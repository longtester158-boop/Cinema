# Database QLRapPhim - Hệ thống Quản lý Rạp Chiếu Phim

## 📁 Cấu trúc Files

| File | Mô tả |
|------|-------|
| `QLRapPhim_ALL_IN_ONE.sql` | Schema database (bảng, functions, SPs, triggers, cursors) |
| `DuLieuMau.sql` | Dữ liệu mẫu đầy đủ để test |

## 🚀 Hướng dẫn Setup

### Bước 1: Tạo Database Schema
```sql
-- Mở SQL Server Management Studio
-- Chạy file QLRapPhim_ALL_IN_ONE.sql
```

### Bước 2: Thêm Dữ liệu Mẫu
```sql
-- Sau khi schema được tạo xong
-- Chạy file DuLieuMau.sql
```

## 📊 Thống kê Dữ liệu Mẫu

| Bảng | Số lượng | Chi tiết |
|------|----------|----------|
| Loại ghế | 4 | Thường, VIP, Đôi (Sweetbox), Premium |
| Thể loại | 12 | Hành động, Viễn tưởng, Hoạt hình, Kinh dị... |
| Chi nhánh | 8 | CGV, Lotte, Galaxy, BHD |
| Khách hàng | 50 | Đủ độ tuổi (trẻ em, thanh thiếu niên, người lớn) |
| Phim | 30 | Với poster thật từ TMDB |
| Phòng chiếu | 24 | 2D, 3D, IMAX, 4DX, ScreenX, Gold Class |
| Nhân viên | 40 | 5 nhân viên/chi nhánh |
| Ghế | 2880 | 24 phòng x 120 ghế |
| Suất chiếu | 200+ | 7 ngày |
| Đơn đặt vé | 80+ | Đủ trạng thái |
| Vé | 200+ | Chi tiết |
| Thanh toán | 60+ | Đủ phương thức |

## 🎬 Phân loại Phim

| Mã | Mô tả |
|----|-------|
| P | Phim dành cho mọi lứa tuổi |
| C13 | Cấm khán giả dưới 13 tuổi |
| C16 | Cấm khán giả dưới 16 tuổi |
| C18 | Cấm khán giả dưới 18 tuổi |

## 💳 Phương thức Thanh toán

- Tiền mặt
- Thẻ tín dụng
- Momo
- ZaloPay
- VNPay

## 📋 Trạng thái Đơn đặt vé

- Đã thanh toán
- Chờ thanh toán
- Đã hủy
- Đã sử dụng

## 🔐 Tài khoản Đăng nhập

| Username | Password | Vai trò |
|----------|----------|---------|
| admin | 123456 | Quản lý Chi Nhánh |
| manager1 | 123456 | Quản lý Nhân Viên |
| staff1 | 123 | Nhân viên bán vé |

## 🖼️ Poster Phim

Tất cả poster sử dụng URL thật từ TMDB (The Movie Database):
```
https://image.tmdb.org/t/p/w500/[poster_path]
```

## 📦 Stored Procedures

| SP | Mô tả |
|----|-------|
| SP_CAPNHATTONGTIEN_DATVE | Cập nhật tổng tiền đơn đặt vé |
| SP_THEMVE_TUDONGTINHGIA | Thêm vé với giá tự động tính |
| SP_THEMPHONGCHIEUMOI | Thêm phòng chiếu mới |
| SP_DANGKYKHACHHANG | Đăng ký khách hàng |
| SP_TAOCAUHINHGHEMACDINH | Tạo cấu hình ghế mặc định |
| SP_THEMPHIMMOI | Thêm phim mới |
| SP_THEMNHANVIEN | Thêm nhân viên |
| SP_CAPNHATNHANVIEN | Cập nhật nhân viên |
| SP_XOANHANVIEN | Xóa nhân viên |
| SP_THEMCHINHANH | Thêm chi nhánh |
| SP_CAPNHATCHINHANH | Cập nhật chi nhánh |

## ⚡ Functions

| Function | Mô tả |
|----------|-------|
| FN_LAYTENTHELOAI | Lấy tên thể loại theo ID |
| FN_KIEMTRASUCCHUALONNHAT | Kiểm tra phòng có sức chứa lớn nhất |
| FN_TINHTONGSUCCHUACHINHANH | Tính tổng sức chứa chi nhánh |
| FN_LAYTONGTIENDONHANG | Lấy tổng tiền đơn hàng |
| FN_TONGPHUPHIGHETHEOPHONG | Tổng phụ phí ghế theo phòng |
| FN_KIEMTRATRUNGLICHCHIEU | Kiểm tra trùng lịch chiếu |
| UF_DEMNHANVIEN | Đếm nhân viên theo chi nhánh |

## 🔔 Triggers

| Trigger | Mô tả |
|---------|-------|
| LOGXOAVE | Log vé bị xóa |
| TR_VE_CAPNHATTONGTIEN | Cập nhật tổng tiền khi thay đổi vé |
| CAPNHATTENPHONG_UPPER | Tự động viết hoa tên phòng |
| GHILOGCAPNHATDIENTHOAI | Log thay đổi SĐT khách hàng |
| TRG_NGANXOATHELOAI | Ngăn xóa thể loại đang sử dụng |
| TR_DATVE_AUTOSETNGAYDAT | Tự động set ngày đặt |

## ⚠️ Lưu ý

1. Chạy `QLRapPhim_ALL_IN_ONE.sql` trước
2. Sau đó chạy `DuLieuMau.sql`
3. File `DuLieuMau.sql` sẽ xóa dữ liệu cũ và thêm dữ liệu mới
4. Suất chiếu được tạo động dựa trên ngày hiện tại (GETDATE())
s