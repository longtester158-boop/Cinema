# 🧪 Hướng Dẫn Test API

## 1️⃣ Khởi động server

```bash
cd QLRapPhim
npm run server:dev
```

Hoặc chạy cả frontend + backend cùng lúc:
```bash
npm start
```

---

## 2️⃣ Test các API bằng Postman hoặc Thunder Client (VSCode Extension)

### ✅ Health Check
```http
GET http://localhost:3000/api/health
```

### 🎬 Movies API

#### Lấy danh sách phim
```http
GET http://localhost:3000/api/movies
```

#### Lấy chi tiết phim
```http
GET http://localhost:3000/api/movies/1
```

#### Thêm phim mới
```http
POST http://localhost:3000/api/movies
Content-Type: application/json

{
  "TenPhim": "Avengers: Endgame",
  "DaoDien": "Anh em Russo",
  "TheLoai": "Hành động",
  "ThoiLuong": 180,
  "PhanLoai": "R13",
  "NgayCongChieu": "2024-12-01",
  "MoTa": "Phim siêu anh hùng",
  "HinhAnh": "https://image.tmdb.org/t/p/w500/avengers.jpg"
}
```

---

### 📅 Showtimes API

#### Lấy suất chiếu theo phim
```http
GET http://localhost:3000/api/showtimes?movieId=1&date=2024-12-01
```

#### Thêm suất chiếu
```http
POST http://localhost:3000/api/showtimes
Content-Type: application/json

{
  "MaPhim": 1,
  "MaPhongChieu": 1,
  "NgayChieu": "2024-12-15",
  "GioChieu": "18:00:00",
  "GiaVe": 100000
}
```

---

### 🎫 Bookings API

#### Lấy ghế đã đặt
```http
GET http://localhost:3000/api/bookings/seats/1
```

#### Đặt vé mới
```http
POST http://localhost:3000/api/bookings
Content-Type: application/json

{
  "MaSuatChieu": 1,
  "MaKhachHang": null,
  "DanhSachGhe": [
    { "MaGhe": 1, "Gia": 100000 },
    { "MaGhe": 2, "Gia": 100000 }
  ],
  "TongTien": 200000,
  "PhuongThucThanhToan": "Tiền mặt"
}
```

#### Lấy danh sách đặt vé
```http
GET http://localhost:3000/api/bookings
```

#### Hủy đặt vé
```http
PUT http://localhost:3000/api/bookings/1/cancel
```

---

### 👥 Staff API

#### Đăng nhập nhân viên
```http
POST http://localhost:3000/api/staff/login
Content-Type: application/json

{
  "username": "admin",
  "password": "123456"
}
```

#### Lấy danh sách nhân viên
```http
GET http://localhost:3000/api/staff
```

#### Thêm nhân viên mới
```http
POST http://localhost:3000/api/staff
Content-Type: application/json

{
  "TenNhanVien": "Nguyễn Văn A",
  "ChucVu": "Nhân viên",
  "MaChiNhanh": 1,
  "TenDangNhap": "nva",
  "MatKhau": "123456",
  "SoDienThoai": "0901234567",
  "Email": "nva@cgv.com"
}
```

---

## 3️⃣ Test bằng Browser

Mở trình duyệt và vào:
```
http://localhost:3000/api/health
http://localhost:3000/api/movies
```

---

## 4️⃣ Test bằng cURL (Terminal)

```bash
# Health check
curl http://localhost:3000/api/health

# Lấy danh sách phim
curl http://localhost:3000/api/movies

# Đăng nhập
curl -X POST http://localhost:3000/api/staff/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"123456"}'
```

---

## ❗ Lỗi thường gặp

### Lỗi: "Connection refused"
➡️ Kiểm tra SQL Server có đang chạy không

### Lỗi: "Login failed for user"
➡️ Kiểm tra lại username/password trong file .env

### Lỗi: "CORS"
➡️ Đảm bảo frontend chạy ở port 5173
