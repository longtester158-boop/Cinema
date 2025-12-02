const express = require('express');
const router = express.Router();
const { sql, getConnection } = require('../config/database');

// POST: Đăng nhập nhân viên
router.post('/login', async (req, res) => {
  try {
    const username = (req.body.username || req.body.user || '').toString().trim();
    const password = (req.body.password || req.body.pass || req.body.PasswordHash || '').toString();

    const pool = await getConnection();
    const result = await pool.request()
      .input('Login', sql.VarChar, username)
      .input('PasswordHash', sql.VarChar, password)
      .query(`
        SELECT 
          nv.NhanVienID,
          nv.TenNhanVien,
          nv.ChucVu,
          nv.ChiNhanhID,
          nv.DienThoai,
          cn.TenChiNhanh,
          cn.DiaChi
        FROM NhanVien nv
        LEFT JOIN ChiNhanh cn ON nv.ChiNhanhID = cn.ChiNhanhID
        WHERE (LOWER(nv.UserName) = LOWER(@Login) OR nv.DienThoai = @Login)
          AND nv.PasswordHash = @PasswordHash
      `);

    if (result.recordset.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Tên đăng nhập hoặc mật khẩu không đúng'
      });
    }

    const staff = result.recordset[0];
    res.json({
      success: true,
      message: 'Đăng nhập thành công',
      data: staff
    });
  } catch (error) {
    console.error('Lỗi đăng nhập:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

// GET: Lấy danh sách nhân viên (dùng Function UF_DEMNHANVIEN)
router.get('/', async (req, res) => {
  try {
    const { branchId, position } = req.query;
    
    const pool = await getConnection();
    let query = `
      SELECT 
        nv.NhanVienID,
        nv.TenNhanVien,
        nv.ChucVu,
        nv.ChiNhanhID,
        nv.UserName,
        nv.DienThoai,
        cn.TenChiNhanh,
        dbo.UF_DEMNHANVIEN(nv.ChiNhanhID) AS TongNVChiNhanh
      FROM NhanVien nv
      LEFT JOIN ChiNhanh cn ON nv.ChiNhanhID = cn.ChiNhanhID
      WHERE 1=1
    `;
    
    const request = pool.request();
    
    if (branchId) {
      query += ` AND nv.ChiNhanhID = @ChiNhanhID`;
      request.input('ChiNhanhID', sql.Int, branchId);
    }
    
    if (position) {
      query += ` AND nv.ChucVu = @ChucVu`;
      request.input('ChucVu', sql.NVarChar, position);
    }
    
    query += ` ORDER BY nv.TenNhanVien`;
    
    const result = await request.query(query);
    
    res.json({
      success: true,
      data: result.recordset
    });
  } catch (error) {
    console.error('Lỗi lấy danh sách nhân viên:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

// GET: Chi tiết nhân viên
router.get('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .input('NhanVienID', sql.Int, req.params.id)
      .query(`
        SELECT 
          nv.NhanVienID,
          nv.TenNhanVien,
          nv.ChucVu,
          nv.ChiNhanhID,
          nv.UserName,
          nv.DienThoai,
          cn.TenChiNhanh,
          cn.DiaChi
        FROM NhanVien nv
        LEFT JOIN ChiNhanh cn ON nv.ChiNhanhID = cn.ChiNhanhID
        WHERE nv.NhanVienID = @NhanVienID
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy nhân viên'
      });
    }
    
    res.json({
      success: true,
      data: result.recordset[0]
    });
  } catch (error) {
    console.error('Lỗi lấy chi tiết nhân viên:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

// POST: Thêm nhân viên mới (dùng SP_THEMNHANVIEN)
router.post('/', async (req, res) => {
  try {
    const { TenNhanVien, ChucVu, ChiNhanhID, UserName, PasswordHash, DienThoai } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('TENNV', sql.NVarChar, TenNhanVien)
      .input('CHUCVU', sql.NVarChar, ChucVu)
      .input('CHINHANHID', sql.Int, ChiNhanhID)
      .input('USERNAME', sql.VarChar, UserName)
      .input('PASSWORDHASH', sql.VarChar, PasswordHash)
      .input('DIENTHOAI', sql.VarChar, DienThoai)
      .execute('SP_THEMNHANVIEN');
    
    res.status(201).json({
      success: true,
      message: 'Thêm nhân viên thành công'
    });
  } catch (error) {
    console.error('Lỗi thêm nhân viên:', error);
    res.status(500).json({
      success: false,
      message: error.message.includes('USERNAME') ? 'Tên đăng nhập đã tồn tại' : 
               error.message.includes('CHI NHÁNH') ? 'Chi nhánh không tồn tại' : 'Lỗi server',
      error: error.message
    });
  }
});

// PUT: Cập nhật thông tin nhân viên (dùng SP_CAPNHATNHANVIEN)
router.put('/:id', async (req, res) => {
  try {
    const { TenNhanVien, ChucVu, ChiNhanhID, UserName, DienThoai } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('NHANVIENID', sql.Int, req.params.id)
      .input('TENNV', sql.NVarChar, TenNhanVien || null)
      .input('CHUCVU', sql.NVarChar, ChucVu || null)
      .input('CHINHANHID', sql.Int, ChiNhanhID || null)
      .input('USERNAME', sql.VarChar, UserName || null)
      .input('DIENTHOAI', sql.VarChar, DienThoai || null)
      .execute('SP_CAPNHATNHANVIEN');
    
    res.json({
      success: true,
      message: 'Cập nhật nhân viên thành công'
    });
  } catch (error) {
    console.error('Lỗi cập nhật nhân viên:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi server',
      error: error.message
    });
  }
});

// PUT: Đổi mật khẩu
router.put('/:id/password', async (req, res) => {
  try {
    const { OldPassword, NewPassword } = req.body;
    
    const pool = await getConnection();
    
    const checkResult = await pool.request()
      .input('NhanVienID', sql.Int, req.params.id)
      .input('OldPassword', sql.VarChar, OldPassword)
      .query(`
        SELECT COUNT(*) AS Count
        FROM NhanVien
        WHERE NhanVienID = @NhanVienID AND PasswordHash = @OldPassword
      `);
    
    if (checkResult.recordset[0].Count === 0) {
      return res.status(400).json({
        success: false,
        message: 'Mật khẩu cũ không đúng'
      });
    }
    
    await pool.request()
      .input('NhanVienID', sql.Int, req.params.id)
      .input('NewPassword', sql.VarChar, NewPassword)
      .query(`
        UPDATE NhanVien
        SET PasswordHash = @NewPassword
        WHERE NhanVienID = @NhanVienID
      `);
    
    res.json({
      success: true,
      message: 'Đổi mật khẩu thành công'
    });
  } catch (error) {
    console.error('Lỗi đổi mật khẩu:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server',
      error: error.message
    });
  }
});

// DELETE: Xóa nhân viên (dùng SP_XOANHANVIEN)
router.delete('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    await pool.request()
      .input('NHANVIENID', sql.Int, req.params.id)
      .execute('SP_XOANHANVIEN');
    
    res.json({
      success: true,
      message: 'Xóa nhân viên thành công'
    });
  } catch (error) {
    console.error('Lỗi xóa nhân viên:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi server',
      error: error.message
    });
  }
});

module.exports = router;
