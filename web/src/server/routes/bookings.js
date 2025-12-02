const express = require('express');
const router = express.Router();
const { sql, getConnection } = require('../config/database');

// POST: Đặt vé mới (dùng Transaction đơn giản)
router.post('/', async (req, res) => {
  try {
    const { 
      KhachHang, 
      SuatChieuID, 
      DanhSachGhe,
      GiaCoban = 100000,
      PhuongThucThanhToan 
    } = req.body;
    
    console.log('Booking request:', { KhachHang, SuatChieuID, DanhSachGhe, GiaCoban, PhuongThucThanhToan });
    
    const pool = await getConnection();
    let khachHangID;
    
    // 1. Kiểm tra/tạo khách hàng
    if (KhachHang.KhachHangID) {
      khachHangID = KhachHang.KhachHangID;
    } else if (KhachHang.DienThoai) {
      const checkPhone = await pool.request()
        .input('DienThoai', sql.VarChar, KhachHang.DienThoai)
        .query('SELECT KhachHangID FROM KhachHang WHERE DienThoai = @DienThoai');
      
      if (checkPhone.recordset.length > 0) {
        khachHangID = checkPhone.recordset[0].KhachHangID;
      } else {
        // Thêm khách hàng mới
        const insertKH = await pool.request()
          .input('TenKhachHang', sql.NVarChar, KhachHang.TenKhachHang)
          .input('Email', sql.NVarChar, KhachHang.Email || 'guest@cinema.vn')
          .input('DienThoai', sql.VarChar, KhachHang.DienThoai)
          .query(`
            INSERT INTO KhachHang (TenKhachHang, Email, DienThoai, NgaySinh)
            VALUES (@TenKhachHang, @Email, @DienThoai, '1990-01-01');
            SELECT SCOPE_IDENTITY() AS KhachHangID;
          `);
        khachHangID = insertKH.recordset[0].KhachHangID;
      }
    }
    
    console.log('KhachHangID:', khachHangID);
    
    // 2. Tính tổng tiền
    let tongTien = 0;
    for (const ghe of DanhSachGhe) {
      const gheInfo = await pool.request()
        .input('GheID', sql.Int, ghe.GheID)
        .query(`
          SELECT lg.GiaTienPhuTro 
          FROM Ghe g JOIN LoaiGhe lg ON g.LoaiGheID = lg.LoaiGheID 
          WHERE g.GheID = @GheID
        `);
      const phuTro = gheInfo.recordset[0]?.GiaTienPhuTro || 0;
      tongTien += GiaCoban + phuTro;
    }
    
    // Áp dụng hệ số ngày (Thứ 2,3 giảm 5%, Thứ 7, CN tăng 5%)
    const scInfo = await pool.request()
      .input('SuatChieuID', sql.Int, SuatChieuID)
      .query('SELECT ThoiGianChieu FROM SuatChieu WHERE SuatChieuID = @SuatChieuID');
    
    if (scInfo.recordset.length > 0) {
      const thu = new Date(scInfo.recordset[0].ThoiGianChieu).getDay();
      if (thu === 1 || thu === 2) tongTien = Math.round(tongTien * 0.95);
      else if (thu === 0 || thu === 6) tongTien = Math.round(tongTien * 1.05);
    }
    
    console.log('TongTien:', tongTien);
    
    // 3. Tạo đơn đặt vé
    const insertDV = await pool.request()
      .input('KhachHangID', sql.Int, khachHangID)
      .input('SuatChieuID', sql.Int, SuatChieuID)
      .input('TongTien', sql.Money, tongTien)
      .query(`
        INSERT INTO DatVe (KhachHangID, SuatChieuID, ThoiGianDat, TongTien, TrangThai)
        VALUES (@KhachHangID, @SuatChieuID, GETDATE(), @TongTien, N'Đã thanh toán');
        SELECT SCOPE_IDENTITY() AS DatVeID;
      `);
    
    const datVeID = insertDV.recordset[0].DatVeID;
    console.log('DatVeID:', datVeID);
    
    // 4. Thêm vé cho từng ghế
    for (const ghe of DanhSachGhe) {
      const gheInfo = await pool.request()
        .input('GheID', sql.Int, ghe.GheID)
        .query(`
          SELECT lg.GiaTienPhuTro 
          FROM Ghe g JOIN LoaiGhe lg ON g.LoaiGheID = lg.LoaiGheID 
          WHERE g.GheID = @GheID
        `);
      const phuTro = gheInfo.recordset[0]?.GiaTienPhuTro || 0;
      let giaVe = GiaCoban + phuTro;
      
      // Áp dụng hệ số ngày
      if (scInfo.recordset.length > 0) {
        const thu = new Date(scInfo.recordset[0].ThoiGianChieu).getDay();
        if (thu === 1 || thu === 2) giaVe = Math.round(giaVe * 0.95);
        else if (thu === 0 || thu === 6) giaVe = Math.round(giaVe * 1.05);
      }
      
      await pool.request()
        .input('DatVeID', sql.Int, datVeID)
        .input('GheID', sql.Int, ghe.GheID)
        .input('GiaTien', sql.Money, giaVe)
        .query(`
          INSERT INTO Ve (DatVeID, GheID, GiaTien)
          VALUES (@DatVeID, @GheID, @GiaTien)
        `);
    }
    
    // 5. Tạo thanh toán
    await pool.request()
      .input('DatVeID', sql.Int, datVeID)
      .input('PhuongThuc', sql.NVarChar, PhuongThucThanhToan || 'Tiền mặt')
      .input('SoTien', sql.Money, tongTien)
      .query(`
        INSERT INTO ThanhToan (DatVeID, PhuongThucThanhToan, SoTien, ThoiGianThanhToan)
        VALUES (@DatVeID, @PhuongThuc, @SoTien, GETDATE())
      `);
    
    // 6. Cập nhật số ghế trống
    await pool.request()
      .input('SuatChieuID', sql.Int, SuatChieuID)
      .input('SoGhe', sql.Int, DanhSachGhe.length)
      .query('UPDATE SuatChieu SET SoGheTrong = SoGheTrong - @SoGhe WHERE SuatChieuID = @SuatChieuID');
    
    console.log('Booking success!');
    
    res.status(201).json({
      success: true,
      message: 'Đặt vé thành công!',
      data: { 
        DatVeID: datVeID,
        KhachHangID: khachHangID,
        TongTien: tongTien
      }
    });
    
  } catch (error) {
    console.error('Lỗi đặt vé:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi khi đặt vé',
      error: error.message
    });
  }
});


// GET: Lấy danh sách đặt vé
router.get('/', async (req, res) => {
  try {
    const { fromDate, toDate, status, branchId } = req.query;
    
    const pool = await getConnection();
    let query = `
      SELECT 
        dv.DatVeID,
        dv.ThoiGianDat,
        dv.TongTien,
        dv.TrangThai,
        kh.TenKhachHang,
        kh.DienThoai,
        kh.Email,
        p.TenPhim,
        sc.ThoiGianChieu,
        cn.TenChiNhanh,
        pc.TenPhong,
        tt.PhuongThucThanhToan,
        (SELECT COUNT(*) FROM Ve v WHERE v.DatVeID = dv.DatVeID) AS SoVe
      FROM DatVe dv
      INNER JOIN KhachHang kh ON dv.KhachHangID = kh.KhachHangID
      INNER JOIN SuatChieu sc ON dv.SuatChieuID = sc.SuatChieuID
      INNER JOIN Phim p ON sc.PhimID = p.PhimID
      INNER JOIN PhongChieu pc ON sc.PhongChieuID = pc.PhongChieuID
      INNER JOIN ChiNhanh cn ON pc.ChiNhanhID = cn.ChiNhanhID
      LEFT JOIN ThanhToan tt ON dv.DatVeID = tt.DatVeID
      WHERE 1=1
    `;
    
    const request = pool.request();
    
    if (fromDate) {
      query += ` AND CAST(dv.ThoiGianDat AS DATE) >= @FromDate`;
      request.input('FromDate', sql.Date, fromDate);
    }
    if (toDate) {
      query += ` AND CAST(dv.ThoiGianDat AS DATE) <= @ToDate`;
      request.input('ToDate', sql.Date, toDate);
    }
    if (status) {
      query += ` AND dv.TrangThai = @Status`;
      request.input('Status', sql.NVarChar, status);
    }
    if (branchId) {
      query += ` AND cn.ChiNhanhID = @ChiNhanhID`;
      request.input('ChiNhanhID', sql.Int, branchId);
    }
    
    query += ` ORDER BY dv.ThoiGianDat DESC`;
    
    const result = await request.query(query);
    
    res.json({
      success: true,
      data: result.recordset
    });
  } catch (error) {
    console.error('Lỗi lấy danh sách đặt vé:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

// GET: Thống kê doanh thu - PHẢI ĐẶT TRƯỚC /:id
router.get('/reports/revenue', async (req, res) => {
  try {
    const { fromDate, toDate, branchId } = req.query;
    
    const pool = await getConnection();
    const request = pool.request();
    
    // Thêm điều kiện ngày
    let dateCondition = '';
    if (fromDate) {
      dateCondition += ` AND CAST(dv.ThoiGianDat AS DATE) >= @FromDate`;
      request.input('FromDate', sql.Date, fromDate);
    }
    if (toDate) {
      dateCondition += ` AND CAST(dv.ThoiGianDat AS DATE) <= @ToDate`;
      request.input('ToDate', sql.Date, toDate);
    }
    if (branchId) {
      dateCondition += ` AND cn.ChiNhanhID = @ChiNhanhID`;
      request.input('ChiNhanhID', sql.Int, branchId);
    }
    
    // 1. Doanh thu theo chi nhánh
    const branchQuery = `
      SELECT 
        cn.TenChiNhanh,
        COUNT(DISTINCT dv.DatVeID) AS SoDatVe,
        COUNT(v.VeID) AS SoVe,
        ISNULL(SUM(v.GiaTien), 0) AS DoanhThu
      FROM ChiNhanh cn
      LEFT JOIN PhongChieu pc ON cn.ChiNhanhID = pc.ChiNhanhID
      LEFT JOIN SuatChieu sc ON pc.PhongChieuID = sc.PhongChieuID
      LEFT JOIN DatVe dv ON sc.SuatChieuID = dv.SuatChieuID AND dv.TrangThai IN (N'Đã thanh toán', N'Đã sử dụng')
      LEFT JOIN Ve v ON dv.DatVeID = v.DatVeID
      WHERE 1=1 ${dateCondition}
      GROUP BY cn.ChiNhanhID, cn.TenChiNhanh
      ORDER BY DoanhThu DESC
    `;
    
    const branchResult = await request.query(branchQuery);
    
    // 2. Top phim bán chạy
    const request2 = pool.request();
    if (fromDate) request2.input('FromDate', sql.Date, fromDate);
    if (toDate) request2.input('ToDate', sql.Date, toDate);
    
    const topMoviesQuery = `
      SELECT TOP 10
        p.TenPhim,
        COUNT(v.VeID) AS SoVe,
        ISNULL(SUM(v.GiaTien), 0) AS DoanhThu
      FROM Phim p
      LEFT JOIN SuatChieu sc ON p.PhimID = sc.PhimID
      LEFT JOIN DatVe dv ON sc.SuatChieuID = dv.SuatChieuID AND dv.TrangThai IN (N'Đã thanh toán', N'Đã sử dụng')
      LEFT JOIN Ve v ON dv.DatVeID = v.DatVeID
      WHERE 1=1 ${fromDate ? ' AND CAST(dv.ThoiGianDat AS DATE) >= @FromDate' : ''} 
            ${toDate ? ' AND CAST(dv.ThoiGianDat AS DATE) <= @ToDate' : ''}
      GROUP BY p.PhimID, p.TenPhim
      HAVING COUNT(v.VeID) > 0
      ORDER BY SoVe DESC
    `;
    
    const topMoviesResult = await request2.query(topMoviesQuery);
    
    // 3. Tổng hợp
    const request3 = pool.request();
    if (fromDate) request3.input('FromDate', sql.Date, fromDate);
    if (toDate) request3.input('ToDate', sql.Date, toDate);
    
    const summaryQuery = `
      SELECT 
        ISNULL(SUM(v.GiaTien), 0) AS TotalRevenue,
        COUNT(DISTINCT dv.DatVeID) AS TotalBookings,
        COUNT(v.VeID) AS TotalTickets
      FROM DatVe dv
      LEFT JOIN Ve v ON dv.DatVeID = v.DatVeID
      WHERE dv.TrangThai IN (N'Đã thanh toán', N'Đã sử dụng')
      ${fromDate ? ' AND CAST(dv.ThoiGianDat AS DATE) >= @FromDate' : ''} 
      ${toDate ? ' AND CAST(dv.ThoiGianDat AS DATE) <= @ToDate' : ''}
    `;
    
    const summaryResult = await request3.query(summaryQuery);
    const summary = summaryResult.recordset[0] || { TotalRevenue: 0, TotalBookings: 0, TotalTickets: 0 };
    
    res.json({
      success: true,
      data: {
        byBranch: branchResult.recordset,
        topMovies: topMoviesResult.recordset,
        totalRevenue: summary.TotalRevenue,
        totalBookings: summary.TotalBookings,
        totalTickets: summary.TotalTickets
      }
    });
  } catch (error) {
    console.error('Lỗi thống kê doanh thu:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

// GET: Chi tiết đặt vé (dùng Function FN_LAYTONGTIENDONHANG)
router.get('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    
    const bookingResult = await pool.request()
      .input('DatVeID', sql.Int, req.params.id)
      .query(`
        SELECT 
          dv.*,
          dbo.FN_LAYTONGTIENDONHANG(dv.DatVeID) AS TongTienTinhLai,
          kh.TenKhachHang,
          kh.Email,
          kh.DienThoai,
          kh.NgaySinh,
          p.TenPhim,
          p.Poster,
          p.ThoiLuongPhut,
          p.PhanLoai,
          sc.ThoiGianChieu,
          cn.TenChiNhanh,
          cn.DiaChi,
          pc.TenPhong,
          pc.LoaiManHinh,
          tt.PhuongThucThanhToan,
          tt.ThoiGianThanhToan
        FROM DatVe dv
        INNER JOIN KhachHang kh ON dv.KhachHangID = kh.KhachHangID
        INNER JOIN SuatChieu sc ON dv.SuatChieuID = sc.SuatChieuID
        INNER JOIN Phim p ON sc.PhimID = p.PhimID
        INNER JOIN PhongChieu pc ON sc.PhongChieuID = pc.PhongChieuID
        INNER JOIN ChiNhanh cn ON pc.ChiNhanhID = cn.ChiNhanhID
        LEFT JOIN ThanhToan tt ON dv.DatVeID = tt.DatVeID
        WHERE dv.DatVeID = @DatVeID
      `);
    
    if (bookingResult.recordset.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đặt vé'
      });
    }
    
    const seatsResult = await pool.request()
      .input('DatVeID', sql.Int, req.params.id)
      .query(`
        SELECT g.HangGhe, g.SoGhe, lg.TenLoaiGhe, v.GiaTien
        FROM Ve v
        INNER JOIN Ghe g ON v.GheID = g.GheID
        INNER JOIN LoaiGhe lg ON g.LoaiGheID = lg.LoaiGheID
        WHERE v.DatVeID = @DatVeID
        ORDER BY g.HangGhe, g.SoGhe
      `);
    
    res.json({
      success: true,
      data: {
        ...bookingResult.recordset[0],
        seats: seatsResult.recordset
      }
    });
  } catch (error) {
    console.error('Lỗi lấy chi tiết đặt vé:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});


// PUT: Hủy đặt vé (trigger LOGXOAVE sẽ ghi log khi xóa vé)
router.put('/:id/cancel', async (req, res) => {
  try {
    const pool = await getConnection();
    
    // Cập nhật trạng thái hủy
    await pool.request()
      .input('DatVeID', sql.Int, req.params.id)
      .query(`UPDATE DatVe SET TrangThai = N'Đã hủy' WHERE DatVeID = @DatVeID`);
    
    // Hoàn lại số ghế trống
    await pool.request()
      .input('DatVeID', sql.Int, req.params.id)
      .query(`
        UPDATE sc
        SET SoGheTrong = SoGheTrong + (SELECT COUNT(*) FROM Ve WHERE DatVeID = @DatVeID)
        FROM SuatChieu sc
        INNER JOIN DatVe dv ON sc.SuatChieuID = dv.SuatChieuID
        WHERE dv.DatVeID = @DatVeID
      `);
    
    res.json({
      success: true,
      message: 'Hủy đặt vé thành công'
    });
  } catch (error) {
    console.error('Lỗi hủy đặt vé:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi server',
      error: error.message
    });
  }
});

// POST: Tính giá vé preview (dùng logic từ SP_THEMVE_TUDONGTINHGIA)
router.post('/calculate-price', async (req, res) => {
  try {
    const { SuatChieuID, GheID, GiaCoban = 100000 } = req.body;
    
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('SuatChieuID', sql.Int, SuatChieuID)
      .input('GheID', sql.Int, GheID)
      .query(`
        SELECT 
          sc.ThoiGianChieu,
          lg.GiaTienPhuTro,
          lg.TenLoaiGhe,
          g.HangGhe,
          g.SoGhe
        FROM SuatChieu sc
        CROSS JOIN Ghe g
        JOIN LoaiGhe lg ON g.LoaiGheID = lg.LoaiGheID
        WHERE sc.SuatChieuID = @SuatChieuID AND g.GheID = @GheID
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy thông tin suất chiếu hoặc ghế'
      });
    }
    
    const { ThoiGianChieu, GiaTienPhuTro, TenLoaiGhe, HangGhe, SoGhe } = result.recordset[0];
    
    // Tính giá theo logic của SP_THEMVE_TUDONGTINHGIA
    const tongGiaTam = GiaCoban + GiaTienPhuTro;
    const thu = new Date(ThoiGianChieu).getDay() + 1;
    
    let giaChinhThuc;
    if (thu === 2 || thu === 3) {
      giaChinhThuc = tongGiaTam * 0.95;
    } else if (thu === 7 || thu === 1) {
      giaChinhThuc = tongGiaTam * 1.05;
    } else {
      giaChinhThuc = tongGiaTam;
    }
    
    res.json({
      success: true,
      data: {
        GheInfo: `${HangGhe}${SoGhe}`,
        LoaiGhe: TenLoaiGhe,
        GiaCoban: GiaCoban,
        GiaPhuTro: GiaTienPhuTro,
        GiaChinhThuc: Math.round(giaChinhThuc),
        ThoiGianChieu: ThoiGianChieu,
        ThuTrongTuan: thu
      }
    });
  } catch (error) {
    console.error('Lỗi tính giá vé:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

module.exports = router;
