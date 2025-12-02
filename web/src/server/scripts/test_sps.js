const { getConnection, sql } = require('../config/database');

async function runTests() {
  try {
    const pool = await getConnection();
    // Debug: dump stored procedure definition for SP_DATVE_MOI
    try {
      const spDef = await pool.request().query("SELECT OBJECT_DEFINITION(OBJECT_ID('SP_DATVE_MOI')) AS ProcText");
      console.log('\n=== SP_DATVE_MOI DEFINITION ===');
      console.log(spDef.recordset[0].ProcText);
      console.log('=== END SP_DATVE_MOI DEFINITION ===\n');
    } catch (err) {
      console.warn('Không thể lấy definition cho SP_DATVE_MOI:', err.message || err);
    }
    const now = Date.now();
    const phone = `0998${Math.floor(Math.random() * 9000) + 1000}`;
  const email = `sptest${now}@example.com`;
    const name = `SPTest ${now}`;

  console.log('1) Gọi SP_DANGKYKHACHHANG...');
    const reg = await pool.request()
      .input('TENKHACHHANG', sql.NVarChar, name)
      .input('EMAIL', sql.NVarChar, email)
      .input('DIENTHOAI', sql.VarChar, phone)
      .input('NGAYSINH', sql.Date, '1990-01-01')
      .execute('SP_DANGKYKHACHHANG');

    console.log('SP_DANGKYKHACHHANG result.recordset:');
    console.dir(reg.recordset, { depth: 5 });

    let khachHangId = reg.recordset && reg.recordset[0] && (reg.recordset[0].NEWKHACHHANGID || reg.recordset[0].NEWKHACHHANGID);
    if (!khachHangId) {
      console.warn('SP trả về NEWKHACHHANGID = null, kiểm tra KhachHang theo email...');
      const existing = await pool.request()
        .input('Email', sql.NVarChar, email)
        .query('SELECT KhachHangID FROM KhachHang WHERE Email = @Email');
      if (existing.recordset && existing.recordset.length > 0) {
        khachHangId = existing.recordset[0].KhachHangID;
        console.log('Tìm thấy khách hàng theo email, sử dụng KhachHangID=', khachHangId);
      } else {
        console.error('Không nhận được NEWKHACHHANGID từ SP_DANGKYKHACHHANG và không tìm thấy bản ghi trùng, aborting');
        process.exit(1);
      }
    }

  console.log(`Tạo Khách hàng thành công (hoặc dùng existing): KhachHangID=${khachHangId}`);

    // 2) Tìm một suất chiếu có ghế trống
    console.log('2) Tìm 1 suất chiếu có ít nhất 1 ghế trống...');
    const showtimes = await pool.request().query('SELECT SuatChieuID, PhongChieuID FROM SuatChieu');
    let chosen = null;
    for (const s of showtimes.recordset) {
      // Skip showtimes with existing tickets (Ve) to avoid SP_DATVE_MOI 'Có ghế đã được đặt.' error
      const countRes = await pool.request().input('SuatChieuID', sql.Int, s.SuatChieuID)
        .query('SELECT COUNT(*) AS CNT FROM Ve v INNER JOIN DatVe dv ON v.DatVeID = dv.DatVeID WHERE dv.SuatChieuID = @SuatChieuID');
      const cnt = countRes.recordset[0].CNT;
      if (cnt > 0) {
        continue; // try next showtime
      }
      const seatsResult = await pool.request()
        .input('PhongChieuID', sql.Int, s.PhongChieuID)
        .input('SuatChieuID', sql.Int, s.SuatChieuID)
        .query(`
          SELECT 
            g.GheID,
            CASE WHEN EXISTS (
              SELECT 1 FROM Ve v INNER JOIN DatVe dv ON v.DatVeID = dv.DatVeID
              WHERE v.GheID = g.GheID AND dv.SuatChieuID = @SuatChieuID AND dv.TrangThai != N'Đã hủy'
            ) THEN 1 ELSE 0 END AS DaDat
          FROM Ghe g
          WHERE g.PhongChieuID = @PhongChieuID
        `);
  const free = seatsResult.recordset.find(x => x.DaDat === 0 || x.DaDat === 0);
      if (free) {
        chosen = { suatChieuId: s.SuatChieuID, phongChieuId: s.PhongChieuID, gheId: free.GheID };
        break;
      }
    }
    if (!chosen) {
      console.error('Không tìm thấy suất chiếu có ghế trống.');
      process.exit(1);
    }
    console.log('Chọn SuấtChiếu:', chosen.suatChieuId, 'Phong:', chosen.phongChieuId, 'Ghe:', chosen.gheId);
    console.log('3) Gọi SP_DATVE_MOI...');
    const datve = await pool.request()
      .input('KHACHHANGID', sql.Int, khachHangId)
      .input('SUATCHIEUID', sql.Int, chosen.suatChieuId)
      .input('TONGTIEN', sql.Decimal(18, 2), 0)
      .execute('SP_DATVE_MOI');
    
    console.log('SP_DATVE_MOI result object:');
    console.dir(datve, { depth: 5 });
    
    let datVeId = null;
    if (datve.recordset && datve.recordset.length > 0) {
      datVeId = datve.recordset[0].NEWDATVEID || datve.recordset[0].NEWDATVEID;
    } else if (datve.returnValue !== undefined && datve.returnValue > 0) {
      datVeId = datve.returnValue;
    } else if (datve.output && Object.keys(datve.output).length > 0) {
      // if SP uses output param
      const key = Object.keys(datve.output)[0];
      datVeId = datve.output[key];
    }
    if (!datVeId) {
      console.warn('SP_DATVE_MOI không trả về NEWDATVEID, truy vấn DatVe để lấy DatVeID...');
      const lookup = await pool.request()
        .input('KHACHHANGID', sql.Int, khachHangId)
        .input('SUATCHIEUID', sql.Int, chosen.suatChieuId)
        .query('SELECT TOP 1 DatVeID FROM DatVe WHERE KhachHangID = @KHACHHANGID AND SuatChieuID = @SUATCHIEUID ORDER BY ThoiGianDat DESC');
      if (lookup.recordset && lookup.recordset.length > 0) {
        datVeId = lookup.recordset[0].DatVeID;
        console.log('Tìm thấy DatVeID thông qua truy vấn:', datVeId);
      } else {
        console.error('Không thể tìm DatVe vừa tạo. Aborting');
        process.exit(1);
      }
    }

    console.log(`Tạo DatVe thành công: DatVeID=${datVeId}`);

    console.log('4) Gọi SP_THEMVE_TUDONGTINHGIA cho ghế đã chọn...');
    const themve = await pool.request()
      .input('DATVEID', sql.Int, datVeId)
      .input('GHEID', sql.Int, chosen.gheId)
      .input('GIACOBAN', sql.Money, 100000)
      .execute('SP_THEMVE_TUDONGTINHGIA');

    console.log('SP_THEMVE_TUDONGTINHGIA executed');

    const totalRes = await pool.request()
      .input('DatVeID', sql.Int, datVeId)
      .query('SELECT TONGTIEN FROM DatVe WHERE DatVeID = @DatVeID');

    console.log('Tổng tiền sau khi thêm vé:');
    console.dir(totalRes.recordset, { depth: 5 });

    console.log('\n-- Kiểm tra xong, bắt đầu xóa dữ liệu test...');

    try {
      // Xóa Ve
      await pool.request().input('DatVeID', sql.Int, datVeId).query('DELETE FROM Ve WHERE DatVeID = @DatVeID');
      // Xóa DatVe
      await pool.request().input('DatVeID', sql.Int, datVeId).query('DELETE FROM DatVe WHERE DatVeID = @DatVeID');
      // Xóa KhachHang
      await pool.request().input('KhachHangID', sql.Int, khachHangId).query('DELETE FROM KhachHang WHERE KhachHangID = @KhachHangID');
      console.log('Test data cleaned up (Ve, DatVe, KhachHang).');
    } catch (cleanupErr) {
      console.error('Lỗi khi xóa dữ liệu test:', cleanupErr.message || cleanupErr);
    }
    process.exit(0);
  } catch (err) {
    console.error('Lỗi khi chạy các SP:', err);
    process.exit(1);
  }
}

runTests();
