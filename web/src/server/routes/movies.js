const express = require('express');
const router = express.Router();
const { sql, getConnection } = require('../config/database');

// GET: Lấy danh sách phim (dùng Function FN_LAYTENTHELOAI)
router.get('/', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .query(`
        SELECT 
          p.PhimID,
          p.TenPhim,
          p.DaoDien,
          p.ThoiLuongPhut,
          p.NgayCongChieu,
          p.MoTa,
          p.Poster,
          p.PhanLoai,
          p.TheLoaiID,
          dbo.FN_LAYTENTHELOAI(p.TheLoaiID) AS TenTheLoai
        FROM Phim p
        ORDER BY p.NgayCongChieu DESC
      `);
    
    res.json({
      success: true,
      data: result.recordset
    });
  } catch (error) {
    console.error('Lỗi lấy danh sách phim:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi lấy danh sách phim',
      error: error.message
    });
  }
});

// GET: Lấy chi tiết phim theo ID (dùng Function FN_LAYTENTHELOAI)
router.get('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .input('PhimID', sql.Int, req.params.id)
      .query(`
        SELECT 
          p.PhimID,
          p.TenPhim,
          p.DaoDien,
          p.ThoiLuongPhut,
          p.NgayCongChieu,
          p.MoTa,
          p.Poster,
          p.PhanLoai,
          p.TheLoaiID,
          dbo.FN_LAYTENTHELOAI(p.TheLoaiID) AS TenTheLoai
        FROM Phim p
        WHERE p.PhimID = @PhimID
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy phim'
      });
    }

    res.json({
      success: true,
      data: result.recordset[0]
    });
  } catch (error) {
    console.error('Lỗi lấy chi tiết phim:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

// POST: Thêm phim mới (dùng SP_THEMPHIMMOI)
router.post('/', async (req, res) => {
  try {
    const { TenPhim, DaoDien, TheLoaiID, ThoiLuongPhut, NgayCongChieu, MoTa, Poster, PhanLoai } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('TENPHIM', sql.NVarChar, TenPhim)
      .input('DAODIEN', sql.NVarChar, DaoDien)
      .input('THELOAIID', sql.Int, TheLoaiID)
      .input('THOILUONGPHUT', sql.Int, ThoiLuongPhut)
      .input('NGAYCONGCHIEU', sql.Date, NgayCongChieu)
      .input('PHANLOAI', sql.VarChar, PhanLoai || 'P')
      .execute('SP_THEMPHIMMOI');

    res.status(201).json({ 
      success: true, 
      message: 'Thêm phim mới thành công'
    });
  } catch (error) {
    console.error('Lỗi thêm phim:', error);
    res.status(500).json({
      success: false,
      message: error.message.includes('KHÔNG TỒN TẠI') ? 'Mã thể loại không tồn tại' : 
               error.message.includes('ĐÃ TỒN TẠI') ? 'Phim này đã tồn tại' : 'Lỗi server khi thêm phim',
      error: error.message
    });
  }
});

// PUT: Cập nhật phim (dùng query trực tiếp - trigger TRG_NGANXOATHELOAI bảo vệ)
router.put('/:id', async (req, res) => {
  try {
    const { TenPhim, DaoDien, TheLoaiID, ThoiLuongPhut, NgayCongChieu, MoTa, Poster, PhanLoai } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('PhimID', sql.Int, req.params.id)
      .input('TenPhim', sql.NVarChar, TenPhim)
      .input('DaoDien', sql.NVarChar, DaoDien)
      .input('TheLoaiID', sql.Int, TheLoaiID)
      .input('ThoiLuongPhut', sql.Int, ThoiLuongPhut)
      .input('NgayCongChieu', sql.Date, NgayCongChieu)
      .input('MoTa', sql.NVarChar, MoTa)
      .input('Poster', sql.VarChar, Poster)
      .input('PhanLoai', sql.VarChar, PhanLoai)
      .query(`
        UPDATE Phim SET
          TenPhim = ISNULL(@TenPhim, TenPhim),
          DaoDien = ISNULL(@DaoDien, DaoDien),
          TheLoaiID = ISNULL(@TheLoaiID, TheLoaiID),
          ThoiLuongPhut = ISNULL(@ThoiLuongPhut, ThoiLuongPhut),
          NgayCongChieu = ISNULL(@NgayCongChieu, NgayCongChieu),
          MoTa = ISNULL(@MoTa, MoTa),
          Poster = ISNULL(@Poster, Poster),
          PhanLoai = ISNULL(@PhanLoai, PhanLoai)
        WHERE PhimID = @PhimID
      `);
    
    res.json({
      success: true,
      message: 'Cập nhật phim thành công'
    });
  } catch (error) {
    console.error('Lỗi cập nhật phim:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi server khi cập nhật phim',
      error: error.message
    });
  }
});

// DELETE: Xóa phim (trigger TRG_NGANXOATHELOAI bảo vệ thể loại)
router.delete('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    
    // Kiểm tra phim có suất chiếu không
    const checkResult = await pool.request()
      .input('PhimID', sql.Int, req.params.id)
      .query('SELECT COUNT(*) AS Count FROM SuatChieu WHERE PhimID = @PhimID');
    
    if (checkResult.recordset[0].Count > 0) {
      return res.status(400).json({
        success: false,
        message: 'Không thể xóa phim đã có suất chiếu'
      });
    }
    
    await pool.request()
      .input('PhimID', sql.Int, req.params.id)
      .query('DELETE FROM Phim WHERE PhimID = @PhimID');
    
    res.json({
      success: true,
      message: 'Xóa phim thành công'
    });
  } catch (error) {
    console.error('Lỗi xóa phim:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi server khi xóa phim',
      error: error.message
    });
  }
});

// GET: Lấy danh sách thể loại
router.get('/theloai/all', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .query('SELECT TheLoaiID, TenTheLoai FROM TheLoai ORDER BY TenTheLoai');
    
    res.json({
      success: true,
      data: result.recordset
    });
  } catch (error) {
    console.error('Lỗi lấy thể loại:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

module.exports = router;
