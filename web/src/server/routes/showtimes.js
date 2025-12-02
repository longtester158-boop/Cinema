const express = require('express');
const router = express.Router();
const { sql, getConnection } = require('../config/database');

// GET: Lấy suất chiếu (dùng Function FN_KIEMTRATRUNGLICHCHIEU để kiểm tra)
router.get('/', async (req, res) => {
  try {
    const { movieId, date, branchId } = req.query;
    
    const pool = await getConnection();
    let query = `
      SELECT 
        sc.SuatChieuID,
        sc.PhimID,
        sc.PhongChieuID,
        sc.ThoiGianChieu,
        sc.SoGheTrong,
        p.TenPhim,
        p.ThoiLuongPhut,
        p.PhanLoai,
        p.Poster,
        pc.TenPhong,
        pc.LoaiManHinh,
        pc.SucChua,
        cn.ChiNhanhID,
        cn.TenChiNhanh,
        cn.DiaChi,
        cn.DienThoai,
        dbo.FN_LAYTENTHELOAI(p.TheLoaiID) AS TenTheLoai
      FROM SuatChieu sc
      INNER JOIN Phim p ON sc.PhimID = p.PhimID
      INNER JOIN PhongChieu pc ON sc.PhongChieuID = pc.PhongChieuID
      INNER JOIN ChiNhanh cn ON pc.ChiNhanhID = cn.ChiNhanhID
      WHERE 1=1
    `;
    
    const request = pool.request();
    
    if (movieId) {
      query += ` AND sc.PhimID = @PhimID`;
      request.input('PhimID', sql.Int, movieId);
    }
    if (date) {
      query += ` AND CAST(sc.ThoiGianChieu AS DATE) = @NgayChieu`;
      request.input('NgayChieu', sql.Date, date);
    }
    if (branchId) {
      query += ` AND cn.ChiNhanhID = @ChiNhanhID`;
      request.input('ChiNhanhID', sql.Int, branchId);
    }
    
    query += ` ORDER BY sc.ThoiGianChieu`;
    
    const result = await request.query(query);
    
    res.json({
      success: true,
      data: result.recordset
    });
  } catch (error) {
    console.error('Lỗi lấy suất chiếu:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
});


// GET: Chi tiết suất chiếu
router.get('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .input('SuatChieuID', sql.Int, req.params.id)
      .query(`
        SELECT 
          sc.*,
          p.TenPhim,
          p.DaoDien,
          p.ThoiLuongPhut,
          p.PhanLoai,
          p.Poster,
          p.MoTa,
          dbo.FN_LAYTENTHELOAI(p.TheLoaiID) AS TenTheLoai,
          pc.TenPhong,
          pc.LoaiManHinh,
          pc.SucChua,
          cn.TenChiNhanh,
          cn.DiaChi,
          cn.DienThoai,
          cn.Hotline,
          dbo.FN_KIEMTRASUCCHUALONNHAT() AS PhongLonNhat
        FROM SuatChieu sc
        INNER JOIN Phim p ON sc.PhimID = p.PhimID
        INNER JOIN PhongChieu pc ON sc.PhongChieuID = pc.PhongChieuID
        INNER JOIN ChiNhanh cn ON pc.ChiNhanhID = cn.ChiNhanhID
        WHERE sc.SuatChieuID = @SuatChieuID
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy suất chiếu' });
    }
    
    res.json({ success: true, data: result.recordset[0] });
  } catch (error) {
    console.error('Lỗi lấy chi tiết suất chiếu:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
});

// GET: Lấy ghế của suất chiếu (trigger TR_GHE_TENGHEDUYNHAT đảm bảo ghế duy nhất)
router.get('/:id/seats', async (req, res) => {
  try {
    const pool = await getConnection();
    
    const showtimeResult = await pool.request()
      .input('SuatChieuID', sql.Int, req.params.id)
      .query('SELECT PhongChieuID FROM SuatChieu WHERE SuatChieuID = @SuatChieuID');
    
    if (showtimeResult.recordset.length === 0) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy suất chiếu' });
    }
    
    const phongChieuID = showtimeResult.recordset[0].PhongChieuID;
    
    const result = await pool.request()
      .input('PhongChieuID', sql.Int, phongChieuID)
      .input('SuatChieuID', sql.Int, req.params.id)
      .query(`
        SELECT 
          g.GheID,
          g.HangGhe,
          g.SoGhe,
          lg.TenLoaiGhe,
          lg.GiaTienPhuTro,
          CASE 
            WHEN EXISTS (
              SELECT 1 FROM Ve v 
              INNER JOIN DatVe dv ON v.DatVeID = dv.DatVeID
              WHERE v.GheID = g.GheID 
                AND dv.SuatChieuID = @SuatChieuID
                AND dv.TrangThai != N'Đã hủy'
            ) THEN 1 ELSE 0 
          END AS DaDat
        FROM Ghe g
        INNER JOIN LoaiGhe lg ON g.LoaiGheID = lg.LoaiGheID
        WHERE g.PhongChieuID = @PhongChieuID
        ORDER BY g.HangGhe, g.SoGhe
      `);
    
    res.json({ success: true, data: result.recordset });
  } catch (error) {
    console.error('Lỗi lấy thông tin ghế:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
});

// POST: Thêm suất chiếu (dùng Function FN_KIEMTRATRUNGLICHCHIEU kiểm tra trùng lịch)
router.post('/', async (req, res) => {
  try {
    const { PhimID, PhongChieuID, ThoiGianChieu } = req.body;
    
    const pool = await getConnection();
    
    // Lấy thời lượng phim để tính thời gian kết thúc
    const phimResult = await pool.request()
      .input('PhimID', sql.Int, PhimID)
      .query('SELECT ThoiLuongPhut FROM Phim WHERE PhimID = @PhimID');
    
    if (phimResult.recordset.length === 0) {
      return res.status(400).json({ success: false, message: 'Phim không tồn tại' });
    }
    
    const thoiLuong = phimResult.recordset[0].ThoiLuongPhut;
    const tgBatDau = new Date(ThoiGianChieu);
    const tgKetThuc = new Date(tgBatDau.getTime() + thoiLuong * 60000);
    
    // Kiểm tra trùng lịch bằng Function FN_KIEMTRATRUNGLICHCHIEU
    const checkResult = await pool.request()
      .input('PhongChieuID', sql.Int, PhongChieuID)
      .input('TGBatDau', sql.DateTime, tgBatDau)
      .input('TGKetThuc', sql.DateTime, tgKetThuc)
      .query('SELECT dbo.FN_KIEMTRATRUNGLICHCHIEU(@PhongChieuID, @TGBatDau, @TGKetThuc) AS IsConflict');
    
    if (checkResult.recordset[0].IsConflict === true) {
      return res.status(400).json({ success: false, message: 'Trùng lịch chiếu với suất chiếu khác' });
    }
    
    // Lấy sức chứa phòng
    const phongResult = await pool.request()
      .input('PhongChieuID', sql.Int, PhongChieuID)
      .query('SELECT SucChua FROM PhongChieu WHERE PhongChieuID = @PhongChieuID');
    
    const sucChua = phongResult.recordset[0]?.SucChua || 50;
    
    // Thêm suất chiếu
    const insertResult = await pool.request()
      .input('PhimID', sql.Int, PhimID)
      .input('PhongChieuID', sql.Int, PhongChieuID)
      .input('ThoiGianChieu', sql.DateTime, ThoiGianChieu)
      .input('SoGheTrong', sql.Int, sucChua)
      .query(`
        INSERT INTO SuatChieu (PhimID, PhongChieuID, ThoiGianChieu, SoGheTrong)
        VALUES (@PhimID, @PhongChieuID, @ThoiGianChieu, @SoGheTrong);
        SELECT SCOPE_IDENTITY() AS SuatChieuID;
      `);
    
    res.status(201).json({
      success: true,
      message: 'Thêm suất chiếu thành công',
      data: { SuatChieuID: insertResult.recordset[0].SuatChieuID }
    });
  } catch (error) {
    console.error('Lỗi thêm suất chiếu:', error);
    res.status(500).json({ success: false, message: error.message || 'Lỗi server', error: error.message });
  }
});


// PUT: Cập nhật suất chiếu
router.put('/:id', async (req, res) => {
  try {
    const { PhimID, PhongChieuID, ThoiGianChieu } = req.body;
    
    const pool = await getConnection();
    
    // Kiểm tra có vé đặt chưa
    const checkResult = await pool.request()
      .input('SuatChieuID', sql.Int, req.params.id)
      .query(`
        SELECT COUNT(*) AS Count FROM DatVe 
        WHERE SuatChieuID = @SuatChieuID AND TrangThai != N'Đã hủy'
      `);
    
    if (checkResult.recordset[0].Count > 0) {
      return res.status(400).json({
        success: false,
        message: 'Không thể cập nhật suất chiếu đã có vé đặt'
      });
    }
    
    await pool.request()
      .input('SuatChieuID', sql.Int, req.params.id)
      .input('PhimID', sql.Int, PhimID)
      .input('PhongChieuID', sql.Int, PhongChieuID)
      .input('ThoiGianChieu', sql.DateTime, ThoiGianChieu)
      .query(`
        UPDATE SuatChieu SET
          PhimID = ISNULL(@PhimID, PhimID),
          PhongChieuID = ISNULL(@PhongChieuID, PhongChieuID),
          ThoiGianChieu = ISNULL(@ThoiGianChieu, ThoiGianChieu)
        WHERE SuatChieuID = @SuatChieuID
      `);
    
    res.json({ success: true, message: 'Cập nhật suất chiếu thành công' });
  } catch (error) {
    console.error('Lỗi cập nhật suất chiếu:', error);
    res.status(500).json({ success: false, message: error.message || 'Lỗi server', error: error.message });
  }
});

// DELETE: Xóa suất chiếu
router.delete('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    
    // Kiểm tra có vé đặt chưa
    const checkResult = await pool.request()
      .input('SuatChieuID', sql.Int, req.params.id)
      .query(`
        SELECT COUNT(*) AS Count FROM DatVe 
        WHERE SuatChieuID = @SuatChieuID AND TrangThai != N'Đã hủy'
      `);
    
    if (checkResult.recordset[0].Count > 0) {
      return res.status(400).json({
        success: false,
        message: 'Không thể xóa suất chiếu đã có vé đặt'
      });
    }
    
    await pool.request()
      .input('SuatChieuID', sql.Int, req.params.id)
      .query('DELETE FROM SuatChieu WHERE SuatChieuID = @SuatChieuID');
    
    res.json({ success: true, message: 'Xóa suất chiếu thành công' });
  } catch (error) {
    console.error('Lỗi xóa suất chiếu:', error);
    res.status(500).json({ success: false, message: error.message || 'Lỗi server', error: error.message });
  }
});

// GET: Lấy danh sách chi nhánh (dùng Function FN_TINHTONGSUCCHUACHINHANH)
router.get('/branches/all', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .query(`
        SELECT 
          ChiNhanhID, 
          TenChiNhanh, 
          DiaChi, 
          DienThoai, 
          Hotline,
          dbo.FN_TINHTONGSUCCHUACHINHANH(ChiNhanhID) AS TongSucChua
        FROM ChiNhanh
        ORDER BY TenChiNhanh
      `);
    
    res.json({ success: true, data: result.recordset });
  } catch (error) {
    console.error('Lỗi lấy chi nhánh:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
});

// GET: Lấy phòng chiếu theo chi nhánh (dùng Function FN_KIEMTRASUCCHUALONNHAT)
router.get('/rooms/by-branch/:branchId', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .input('ChiNhanhID', sql.Int, req.params.branchId)
      .query(`
        SELECT 
          PhongChieuID, 
          TenPhong, 
          LoaiManHinh, 
          SucChua, 
          ChiNhanhID
        FROM PhongChieu
        WHERE ChiNhanhID = @ChiNhanhID
        ORDER BY TenPhong
      `);
    
    res.json({ success: true, data: result.recordset });
  } catch (error) {
    console.error('Lỗi lấy phòng chiếu:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
});

// GET: Lấy tất cả phòng chiếu
router.get('/rooms/all', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .query(`
        SELECT 
          pc.PhongChieuID, 
          pc.TenPhong, 
          pc.LoaiManHinh, 
          pc.SucChua, 
          pc.ChiNhanhID, 
          cn.TenChiNhanh,
          dbo.FN_KIEMTRASUCCHUALONNHAT() AS PhongLonNhat
        FROM PhongChieu pc
        INNER JOIN ChiNhanh cn ON pc.ChiNhanhID = cn.ChiNhanhID
        ORDER BY cn.TenChiNhanh, pc.TenPhong
      `);
    
    res.json({ success: true, data: result.recordset });
  } catch (error) {
    console.error('Lỗi lấy phòng chiếu:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
});

// POST: Thêm phòng chiếu mới (dùng SP_THEMPHONGCHIEUMOI)
router.post('/rooms', async (req, res) => {
  try {
    const { TenPhong, SucChua, LoaiManHinh, ChiNhanhID } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('TENPHONG', sql.NVarChar, TenPhong)
      .input('SUCCHUA', sql.Int, SucChua)
      .input('LOAIMANHINH', sql.NVarChar, LoaiManHinh)
      .input('CHINHANHID', sql.Int, ChiNhanhID)
      .execute('SP_THEMPHONGCHIEUMOI');
    
    res.status(201).json({ success: true, message: 'Thêm phòng chiếu thành công' });
  } catch (error) {
    console.error('Lỗi thêm phòng chiếu:', error);
    res.status(500).json({ success: false, message: error.message || 'Lỗi server', error: error.message });
  }
});

// POST: Tạo cấu hình ghế mặc định cho phòng (dùng SP_TAOCAUHINHGHEMACDINH)
router.post('/rooms/:id/seats', async (req, res) => {
  try {
    const { TongSoHang = 8, TongSoGheMoiHang = 10, LoaiGheThuongID = 1 } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('PHONGCHIEUID', sql.Int, req.params.id)
      .input('TONGSOHANG', sql.Int, TongSoHang)
      .input('TONGSOGHEMOIHANG', sql.Int, TongSoGheMoiHang)
      .input('LOAIGHETHUONGID', sql.Int, LoaiGheThuongID)
      .execute('SP_TAOCAUHINHGHEMACDINH');
    
    res.status(201).json({ success: true, message: 'Tạo cấu hình ghế thành công' });
  } catch (error) {
    console.error('Lỗi tạo cấu hình ghế:', error);
    res.status(500).json({ success: false, message: error.message || 'Lỗi server', error: error.message });
  }
});

// POST: Thêm chi nhánh mới (dùng SP_THEMCHINHANH)
router.post('/branches', async (req, res) => {
  try {
    const { TenChiNhanh, DiaChi, DienThoai, Email, Hotline } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('TENCHINHANH', sql.NVarChar, TenChiNhanh)
      .input('DIACHI', sql.NVarChar, DiaChi)
      .input('DIENTHOAI', sql.VarChar, DienThoai)
      .input('EMAIL', sql.VarChar, Email || null)
      .input('HOTLINE', sql.VarChar, Hotline || null)
      .execute('SP_THEMCHINHANH');
    
    res.status(201).json({ success: true, message: 'Thêm chi nhánh thành công' });
  } catch (error) {
    console.error('Lỗi thêm chi nhánh:', error);
    res.status(500).json({ success: false, message: error.message || 'Lỗi server', error: error.message });
  }
});

// PUT: Cập nhật chi nhánh (dùng SP_CAPNHATCHINHANH)
router.put('/branches/:id', async (req, res) => {
  try {
    const { TenChiNhanh, DiaChi, DienThoai, Email, Hotline } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('CHINHANHID', sql.Int, req.params.id)
      .input('TENCHINHANH', sql.NVarChar, TenChiNhanh || null)
      .input('DIACHI', sql.NVarChar, DiaChi || null)
      .input('DIENTHOAI', sql.VarChar, DienThoai || null)
      .input('EMAIL', sql.VarChar, Email || null)
      .input('HOTLINE', sql.VarChar, Hotline || null)
      .execute('SP_CAPNHATCHINHANH');
    
    res.json({ success: true, message: 'Cập nhật chi nhánh thành công' });
  } catch (error) {
    console.error('Lỗi cập nhật chi nhánh:', error);
    res.status(500).json({ success: false, message: error.message || 'Lỗi server', error: error.message });
  }
});

module.exports = router;
