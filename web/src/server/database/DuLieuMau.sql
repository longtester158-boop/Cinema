-- =============================================
-- DULIEUMAU.SQL - DỮ LIỆU MẪU ĐẦY ĐỦ
-- Chạy file này SAU KHI đã chạy QLRapPhim_ALL_IN_ONE.sql
-- Hoặc chạy độc lập nếu database đã tồn tại
-- =============================================

USE QLRapPhim;
GO

-- Xóa dữ liệu cũ (theo thứ tự phụ thuộc)
DELETE FROM ThanhToan;
DELETE FROM Ve;
DELETE FROM DatVe;
DELETE FROM SuatChieu;
DELETE FROM Ghe;
DELETE FROM NhanVien;
DELETE FROM PhongChieu;
DELETE FROM Phim;
DELETE FROM KhachHang;
DELETE FROM ChiNhanh;
DELETE FROM TheLoai;
DELETE FROM LoaiGhe;
GO

-- Reset Identity
DBCC CHECKIDENT ('ThanhToan', RESEED, 0);
DBCC CHECKIDENT ('Ve', RESEED, 0);
DBCC CHECKIDENT ('DatVe', RESEED, 0);
DBCC CHECKIDENT ('SuatChieu', RESEED, 0);
DBCC CHECKIDENT ('Ghe', RESEED, 0);
DBCC CHECKIDENT ('NhanVien', RESEED, 0);
DBCC CHECKIDENT ('PhongChieu', RESEED, 0);
DBCC CHECKIDENT ('Phim', RESEED, 0);
DBCC CHECKIDENT ('KhachHang', RESEED, 0);
DBCC CHECKIDENT ('ChiNhanh', RESEED, 0);
DBCC CHECKIDENT ('TheLoai', RESEED, 0);
DBCC CHECKIDENT ('LoaiGhe', RESEED, 0);
GO

PRINT N'===========================================';
PRINT N'  ĐANG THÊM DỮ LIỆU MẪU ĐẦY ĐỦ...';
PRINT N'===========================================';

-- =============================================
-- 1. LOẠI GHẾ (4 loại)
-- =============================================
INSERT INTO LoaiGhe (TenLoaiGhe, GiaTienPhuTro) VALUES
(N'Thường', 0),
(N'VIP', 30000),
(N'Đôi (Sweetbox)', 60000),
(N'Premium', 50000);
GO
PRINT N'✓ Đã thêm 4 loại ghế';

-- =============================================
-- 2. THỂ LOẠI PHIM (12 thể loại)
-- =============================================
INSERT INTO TheLoai (TenTheLoai) VALUES
(N'Hành động'),
(N'Viễn tưởng'),
(N'Hoạt hình'),
(N'Kinh dị'),
(N'Phiêu lưu'),
(N'Khoa học viễn tưởng'),
(N'Tâm lý'),
(N'Hài hước'),
(N'Tình cảm'),
(N'Tài liệu'),
(N'Gia đình'),
(N'Chiến tranh');
GO
PRINT N'✓ Đã thêm 12 thể loại phim';

-- =============================================
-- 3. CHI NHÁNH (8 chi nhánh)
-- =============================================
INSERT INTO ChiNhanh (TenChiNhanh, DiaChi, DienThoai, Email, Hotline) VALUES
(N'CGV Vincom Đồng Khởi', N'72 Lê Thánh Tôn, Quận 1, TP.HCM', '02838279279', 'cgv.dongkhoi@cgv.vn', '1900 6017'),
(N'CGV Crescent Mall', N'101 Tôn Dật Tiên, Quận 7, TP.HCM', '02854107881', 'cgv.crescent@cgv.vn', '1900 6017'),
(N'CGV Aeon Mall Tân Phú', N'30 Bờ Bao Tân Thắng, Tân Phú, TP.HCM', '02862888666', 'cgv.aeon.tanphu@cgv.vn', '1900 6017'),
(N'CGV Landmark 81', N'772 Điện Biên Phủ, Bình Thạnh, TP.HCM', '02835127979', 'cgv.landmark@cgv.vn', '1900 6017'),
(N'CGV Vivo City', N'1058 Nguyễn Văn Linh, Quận 7, TP.HCM', '02854161616', 'cgv.vivocity@cgv.vn', '1900 6017'),
(N'Lotte Cinema Nowzone', N'235 Nguyễn Văn Cừ, Quận 1, TP.HCM', '02838386868', 'lotte.nowzone@lotte.vn', '1900 6789'),
(N'Galaxy Nguyễn Du', N'116 Nguyễn Du, Quận 1, TP.HCM', '02838231234', 'galaxy.nguyendu@galaxy.vn', '1900 2224'),
(N'BHD Star Bitexco', N'2 Hải Triều, Quận 1, TP.HCM', '02838218989', 'bhd.bitexco@bhd.vn', '1900 2099');
GO
PRINT N'✓ Đã thêm 8 chi nhánh';

-- =============================================
-- 4. KHÁCH HÀNG (50 khách hàng)
-- =============================================
INSERT INTO KhachHang (TenKhachHang, Email, DienThoai, NgaySinh) VALUES
(N'Nguyễn Văn An', 'an.nguyen@gmail.com', '0901234567', '1990-05-15'),
(N'Trần Thị Bích', 'bich.tran@gmail.com', '0912345678', '1988-08-20'),
(N'Lê Minh Cường', 'cuong.le@gmail.com', '0923456789', '1985-03-10'),
(N'Phạm Thu Dung', 'dung.pham@gmail.com', '0934567890', '1992-11-25'),
(N'Hoàng Việt Anh', 'vietanh.hoang@gmail.com', '0945678901', '1987-07-08'),
(N'Võ Tấn Phát', 'phat.vo@gmail.com', '0956789012', '1991-02-14'),
(N'Đỗ Mai Phương', 'phuong.do@gmail.com', '0967890123', '1989-09-30'),
(N'Bùi Thanh Tâm', 'tam.bui@gmail.com', '0978901234', '1993-04-18'),
(N'Ngô Quốc Hùng', 'hung.ngo@gmail.com', '0989012345', '1986-12-05'),
(N'Lý Thị Hồng', 'hong.ly@gmail.com', '0990123456', '1994-06-22'),
(N'Đinh Văn Khoa', 'khoa.dinh@gmail.com', '0901122334', '1983-01-17'),
(N'Trương Minh Tuấn', 'tuan.truong@gmail.com', '0912233445', '1995-08-09'),
(N'Phan Thị Lan', 'lan.phan@gmail.com', '0923344556', '1990-10-28'),
(N'Huỳnh Văn Long', 'long.huynh@gmail.com', '0934455667', '1988-03-14'),
(N'Đặng Thị Mai', 'mai.dang@gmail.com', '0945566778', '1992-07-03'),
(N'Nguyễn Hoàng Nam', 'nam.nguyen.teen@gmail.com', '0956677889', '2008-05-20'),
(N'Trần Thị Ngọc', 'ngoc.tran.teen@gmail.com', '0967788990', '2009-11-15'),
(N'Lê Văn Phong', 'phong.le.teen@gmail.com', '0978899001', '2010-02-28'),
(N'Phạm Thị Quỳnh', 'quynh.pham.teen@gmail.com', '0989900112', '2007-09-10'),
(N'Hoàng Minh Quân', 'quan.hoang.teen@gmail.com', '0990011223', '2008-04-05'),
(N'Võ Gia Bảo', 'bao.vo.kid@gmail.com', '0901223344', '2015-06-18'),
(N'Đỗ Minh Châu', 'chau.do.kid@gmail.com', '0912334455', '2016-12-25'),
(N'Bùi Anh Duy', 'duy.bui.kid@gmail.com', '0923445566', '2014-08-30'),
(N'Ngô Thị Hà', 'ha.ngo.kid@gmail.com', '0934556677', '2017-03-12'),
(N'Lý Văn Khang', 'khang.ly.kid@gmail.com', '0945667788', '2018-07-22'),
(N'Đinh Thị Linh', 'linh.dinh@gmail.com', '0956778899', '1984-11-08'),
(N'Trương Văn Minh', 'minh.truong@gmail.com', '0967889900', '1996-02-19'),
(N'Phan Hoàng Nhật', 'nhat.phan@gmail.com', '0978990011', '1991-05-27'),
(N'Huỳnh Thị Oanh', 'oanh.huynh@gmail.com', '0989001122', '1987-10-14'),
(N'Đặng Văn Phúc', 'phuc.dang@gmail.com', '0990112233', '1993-01-30'),
(N'Nguyễn Thị Quyên', 'quyen.nguyen@gmail.com', '0901334455', '1989-06-11'),
(N'Trần Văn Sơn', 'son.tran@gmail.com', '0912445566', '1985-09-23'),
(N'Lê Thị Thảo', 'thao.le@gmail.com', '0923556677', '1994-12-07'),
(N'Phạm Văn Uy', 'uy.pham@gmail.com', '0934667788', '1990-04-16'),
(N'Hoàng Thị Vân', 'van.hoang@gmail.com', '0945778899', '1988-08-29'),
(N'Võ Văn Xuân', 'xuan.vo@gmail.com', '0956889900', '1992-11-02'),
(N'Đỗ Thị Yến', 'yen.do@gmail.com', '0967990011', '1986-03-25'),
(N'Bùi Văn Zũng', 'zung.bui@gmail.com', '0978001122', '1995-07-18'),
(N'Ngô Thị Ánh', 'anh.ngo@gmail.com', '0989112233', '1991-10-31'),
(N'Lý Văn Bình', 'binh.ly@gmail.com', '0990223344', '1987-02-13'),
(N'Đinh Hoàng Cát', 'cat.dinh.teen@gmail.com', '0901445566', '2009-05-06'),
(N'Trương Thị Diệu', 'dieu.truong.teen@gmail.com', '0912556677', '2008-08-19'),
(N'Phan Văn Em', 'em.phan.teen@gmail.com', '0923667788', '2010-11-24'),
(N'Huỳnh Thị Giang', 'giang.huynh.teen@gmail.com', '0934778899', '2007-04-09'),
(N'Đặng Văn Hải', 'hai.dang.teen@gmail.com', '0945889900', '2009-07-15'),
(N'Nguyễn Minh Inh', 'inh.nguyen.kid@gmail.com', '0956990011', '2016-01-28'),
(N'Trần Thị Kim', 'kim.tran.kid@gmail.com', '0967001122', '2015-04-11'),
(N'Lê Văn Lâm', 'lam.le.kid@gmail.com', '0978112233', '2017-09-03'),
(N'Phạm Thị My', 'my.pham.kid@gmail.com', '0989223344', '2018-12-20'),
(N'Hoàng Văn Nghĩa', 'nghia.hoang.kid@gmail.com', '0990334455', '2014-06-07');
GO
PRINT N'✓ Đã thêm 50 khách hàng';


-- =============================================
-- 5. PHIM (30 phim với poster)
-- Sử dụng URL từ m.media-amazon.com (IMDb) - hoạt động tốt hơn TMDB
-- =============================================
INSERT INTO Phim (TenPhim, DaoDien, TheLoaiID, ThoiLuongPhut, NgayCongChieu, MoTa, Poster, PhanLoai) VALUES
(N'Avengers: Endgame', N'Anthony Russo, Joe Russo', 1, 181, '2024-04-26', 
 N'Sau sự kiện tàn khốc của Infinity War, vũ trụ đang trong tình trạng hoang tàn.',
 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg', 'C13'),

(N'John Wick: Chapter 4', N'Chad Stahelski', 1, 169, '2024-03-24',
 N'John Wick khám phá con đường để đánh bại High Table.',
 'https://m.media-amazon.com/images/M/MV5BMDExZGMyOTMtMDgyYi00NGIwLWJhMTEtOTdkZGFjNmZiMTEwXkEyXkFqcGdeQXVyMjM4NTM5NDY@._V1_SX300.jpg', 'C18'),

(N'Fast X', N'Louis Leterrier', 1, 141, '2024-05-19',
 N'Dom Toretto và gia đình của anh trở thành mục tiêu của con trai trùm ma túy.',
 'https://m.media-amazon.com/images/M/MV5BNzZmOTU1ZTEtYzVhNi00NzQxLWI5ZjAtNWNhNjEwY2E3YmZjXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg', 'C13'),

(N'Mission: Impossible - Dead Reckoning', N'Christopher McQuarrie', 1, 163, '2024-07-12',
 N'Ethan Hunt và nhóm IMF phải theo dõi một loại vũ khí mới đáng sợ.',
 'https://m.media-amazon.com/images/M/MV5BYzFiZjc1YzctMDY3Zi00NGE5LTlmNWEtN2Q3OWFjYjY1NGM2XkEyXkFqcGdeQXVyMTUyMTUzNjQ0._V1_SX300.jpg', 'C13'),

(N'The Equalizer 3', N'Antoine Fuqua', 1, 109, '2024-09-01',
 N'Robert McCall thấy mình như ở nhà ở miền Nam nước Ý.',
 'https://m.media-amazon.com/images/M/MV5BMTU4YjM2MjctMjUwMi00MTdhLTgwZTctMDlhNjFhNTRkYjQyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg', 'C18'),

(N'Dune: Part Two', N'Denis Villeneuve', 2, 166, '2024-03-01',
 N'Paul Atreides hợp nhất với Chani và người Fremen.',
 'https://m.media-amazon.com/images/M/MV5BN2QyZGU4ZDctOWMzMy00NTc5LThlOGQtODhmNDI1NmY5YzAwXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg', 'C13'),

(N'Avatar: The Way of Water', N'James Cameron', 2, 192, '2024-12-16',
 N'Jake Sully sống với gia đình mới của mình trên hành tinh Pandora.',
 'https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_SX300.jpg', 'C13'),

(N'Oppenheimer', N'Christopher Nolan', 2, 180, '2024-07-21',
 N'Câu chuyện về nhà khoa học J. Robert Oppenheimer.',
 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_SX300.jpg', 'C13'),

(N'Spider-Man: Across the Spider-Verse', N'Joaquim Dos Santos', 3, 140, '2024-06-02',
 N'Miles Morales trở lại cho chương tiếp theo của câu chuyện Spider-Verse.',
 'https://m.media-amazon.com/images/M/MV5BMzI0NmVkMjEtYmY4MS00ZDMxLTlkZmEtMzU4MDQxYTMzMjU2XkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg', 'P'),

(N'Elemental', N'Peter Sohn', 3, 101, '2024-06-16',
 N'Theo chân Ember và Wade trong một thành phố đa nguyên tố.',
 'https://m.media-amazon.com/images/M/MV5BMTQ1MjM3Mzk2NF5BMl5BanBnXkFtZTgwMDc2MzM2NzM@._V1_SX300.jpg', 'P'),

(N'Wish', N'Chris Buck, Fawn Veerasunthorn', 3, 95, '2024-11-22',
 N'Asha ước một điều ước mạnh mẽ được trả lời bởi một ngôi sao.',
 'https://m.media-amazon.com/images/M/MV5BMjA0MjA1ODMzMF5BMl5BanBnXkFtZTgwNDg2MDE1NzE@._V1_SX300.jpg', 'P'),

(N'Kung Fu Panda 4', N'Mike Mitchell', 3, 94, '2024-03-08',
 N'Po được chọn để trở thành Lãnh đạo Tâm linh của Thung lũng Hòa bình.',
 'https://m.media-amazon.com/images/M/MV5BYWM1YmZkNTctZDAwNy00ZTU5LWJlYmUtMmRhNGVhNGMxZjRmXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'P'),

(N'Inside Out 2', N'Kelsey Mann', 3, 96, '2024-06-14',
 N'Riley bước vào tuổi dậy thì và trải qua những cảm xúc mới.',
 'https://m.media-amazon.com/images/M/MV5BYTc1MDQ3NjAtOWEzMi00YzE1LWI2OWUtNjQ0OWJkMzI3MDhmXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg', 'P'),

(N'The Nun II', N'Michael Chaves', 4, 110, '2024-09-08',
 N'Sơ Irene một lần nữa đối mặt với thế lực ma quỷ Valak.',
 'https://m.media-amazon.com/images/M/MV5BYjM0YTY4NTUtYzg2Ni00NTliLWI0NTAtYjE0OTY1YzgzYjMzXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C18'),

(N'Insidious: The Red Door', N'Patrick Wilson', 4, 107, '2024-07-07',
 N'Josh Lambert và con trai Dalton phải đối mặt với quá khứ đen tối.',
 'https://m.media-amazon.com/images/M/MV5BMmU1Y2IzYzMtNzY4OC00NWIzLTlmZDMtM2ZhMjVmZDI5MmIyXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C16'),

(N'Five Nights at Freddys', N'Emma Tammi', 4, 109, '2024-10-27',
 N'Một bảo vệ đêm gặp rắc rối làm việc tại Freddys Fazbear Pizza.',
 'https://m.media-amazon.com/images/M/MV5BYTExYWJkNTktNDI5NS00OTMxLWIzMTktNjFhMzU0OGZjZTI4XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C16'),

(N'Talk to Me', N'Danny Philippou', 4, 95, '2024-07-28',
 N'Một nhóm bạn khám phá cách triệu hồi linh hồn bằng bàn tay ướp xác.',
 'https://m.media-amazon.com/images/M/MV5BYWI4YmY0MTctOGE0OS00ZTcwLWE5NzktNjY3YmFhMjkxN2RlXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C18'),

(N'Indiana Jones and the Dial of Destiny', N'James Mangold', 5, 154, '2024-06-30',
 N'Indiana Jones trở lại hành động khi đối mặt với một bí ẩn cổ đại.',
 'https://m.media-amazon.com/images/M/MV5BY2I2MmI5ZDQtNTY5ZS00Zjg0LWFmNjYtNGM2ZWI5NjJlYTQ5XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg', 'C13'),

(N'Wonka', N'Paul King', 5, 116, '2024-12-15',
 N'Câu chuyện về cách Willy Wonka trở thành nhà phát minh vĩ đại nhất.',
 'https://m.media-amazon.com/images/M/MV5BNTJlNGJlMTMtMWI4ZC00YjhmLWEzNDYtZGI4YjVhOWNhNGI3XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'P'),

(N'Aquaman and the Lost Kingdom', N'James Wan', 5, 124, '2024-12-22',
 N'Aquaman phải tạo ra một liên minh để bảo vệ Atlantis.',
 'https://m.media-amazon.com/images/M/MV5BMDliYzM2ZjYtNmQzOS00NjFjLTg2NjgtYjI1NjkwN2Y5NjBkXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C13'),

(N'The Creator', N'Gareth Edwards', 6, 133, '2024-09-29',
 N'Giữa cuộc chiến tương lai giữa loài người và AI.',
 'https://m.media-amazon.com/images/M/MV5BNDUyNTIzNDQtYTZmMi00M2FlLTgyZjUtMGY4N2Y2NjNhZjUwXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C13'),

(N'Rebel Moon - Part One', N'Zack Snyder', 6, 134, '2024-12-22',
 N'Khi một thuộc địa hòa bình bị đe dọa bởi quân đội của bạo chúa.',
 'https://m.media-amazon.com/images/M/MV5BNjMwMzc0ZjctYjlkMi00MDg5LWI0ZjctMDVhMzY5NjkzNjkxXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C16'),

(N'65', N'Scott Beck, Bryan Woods', 6, 93, '2024-03-10',
 N'Phi công Mills phát hiện ra anh mắc kẹt trên Trái Đất 65 triệu năm trước.',
 'https://m.media-amazon.com/images/M/MV5BNjE5YTI0YzItYjA4NC00NjcyLWE0MTgtMTI2NjI2NjllMTI0XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C13'),

(N'Killers of the Flower Moon', N'Martin Scorsese', 7, 206, '2024-10-20',
 N'Khi dầu được phát hiện dưới đất của người Osage ở Oklahoma.',
 'https://m.media-amazon.com/images/M/MV5BMjE4ZTZlNDAtM2Q3YS00YjFjLWJhMjYtOThlZjk4YmI1YzRkXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C16'),

(N'Poor Things', N'Yorgos Lanthimos', 7, 141, '2024-12-08',
 N'Câu chuyện về Bella Baxter được đưa trở lại cuộc sống.',
 'https://m.media-amazon.com/images/M/MV5BNGIyYWMzNjktNDE3MC00YWQyLWEyMmEtN2ZmNzZhZDk3NGJlXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C18'),

(N'Barbie', N'Greta Gerwig', 8, 114, '2024-07-21',
 N'Barbie và Ken có cơ hội đến thế giới thực.',
 'https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljM2I0NDA5XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg', 'C13'),

(N'No Hard Feelings', N'Gene Stupnitsky', 8, 103, '2024-06-23',
 N'Maddie được thuê để hẹn hò với con trai nhút nhát của một cặp vợ chồng giàu.',
 'https://m.media-amazon.com/images/M/MV5BZWE2ZWE5MDQtMTJlZi00MTVjLTkxOTgtODMxMjgwMWVhZGQ2XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C18'),

(N'Anyone But You', N'Will Gluck', 9, 103, '2024-12-22',
 N'Bea và Ben trông giống như cặp đôi hoàn hảo nhưng trở thành kẻ thù.',
 'https://m.media-amazon.com/images/M/MV5BNzJiZmNhZjgtYzc4ZC00ZjdmLTkzMDMtMGU5NjYzNGRiNGQwXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C13'),

(N'The Idea of You', N'Michael Showalter', 9, 115, '2024-05-02',
 N'Solène bắt đầu một mối tình bất ngờ với ca sĩ Hayes Campbell.',
 'https://m.media-amazon.com/images/M/MV5BYjhmMGExZDItYjlhNy00NjQ3LWJmZTMtYTc2NjU0NWM0MjJiXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg', 'C13'),

(N'Migration', N'Benjamin Renner', 11, 83, '2024-12-22',
 N'Một gia đình vịt cố gắng thuyết phục người cha đi nghỉ mát.',
 'https://m.media-amazon.com/images/M/MV5BYWNiNjBhZjAtNzFhNi00MzJiLWI5YmYtOTM1ODU0MTQ5NWE4XkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg', 'P');
GO
PRINT N'✓ Đã thêm 30 phim';

-- =============================================
-- 6. PHÒNG CHIẾU (24 phòng - 3 phòng/chi nhánh)
-- =============================================
INSERT INTO PhongChieu (TenPhong, SucChua, LoaiManHinh, ChiNhanhID) VALUES
(N'PHÒNG 1', 120, N'2D', 1),
(N'PHÒNG 2', 80, N'3D', 1),
(N'PHÒNG IMAX', 200, N'IMAX', 1),
(N'PHÒNG 1', 100, N'2D', 2),
(N'PHÒNG 2', 60, N'3D', 2),
(N'PHÒNG 4DX', 50, N'4DX', 2),
(N'PHÒNG 1', 150, N'2D', 3),
(N'PHÒNG 2', 100, N'3D', 3),
(N'PHÒNG SCREENX', 80, N'ScreenX', 3),
(N'PHÒNG 1', 180, N'2D', 4),
(N'PHÒNG IMAX', 250, N'IMAX', 4),
(N'PHÒNG GOLD CLASS', 40, N'Gold Class', 4),
(N'PHÒNG 1', 100, N'2D', 5),
(N'PHÒNG 2', 80, N'3D', 5),
(N'PHÒNG 3', 60, N'2D', 5),
(N'PHÒNG 1', 120, N'2D', 6),
(N'PHÒNG 2', 90, N'3D', 6),
(N'PHÒNG SUPERPLEX', 300, N'Superplex', 6),
(N'PHÒNG 1', 100, N'2D', 7),
(N'PHÒNG 2', 80, N'3D', 7),
(N'PHÒNG 3', 60, N'2D', 7),
(N'PHÒNG 1', 110, N'2D', 8),
(N'PHÒNG 2', 70, N'3D', 8),
(N'PHÒNG DISCOVERY', 45, N'Discovery', 8);
GO
PRINT N'✓ Đã thêm 24 phòng chiếu';

-- =============================================
-- 7. NHÂN VIÊN (40 nhân viên)
-- =============================================
INSERT INTO NhanVien (TenNhanVien, ChucVu, ChiNhanhID, UserName, PasswordHash, DienThoai) VALUES
(N'Nguyễn Quốc Anh', N'Quản lý Chi Nhánh', 1, 'admin', '123456', '0901000001'),
(N'Trần Thị Bảo', N'Quản lý Nhân Viên', 1, 'manager1', '123456', '0901000002'),
(N'Lê Văn Công', N'Nhân viên bán vé', 1, 'staff1', '123', '0901000003'),
(N'Phạm Thị Duyên', N'Nhân viên bán vé', 1, 'staff2', '123', '0901000004'),
(N'Hoàng Văn Em', N'Nhân viên kỹ thuật', 1, 'tech1', '123', '0901000005'),
(N'Võ Thị Phương', N'Quản lý Chi Nhánh', 2, 'admin2', '123456', '0902000001'),
(N'Đỗ Văn Giang', N'Quản lý Nhân Viên', 2, 'manager2', '123456', '0902000002'),
(N'Bùi Thị Hạnh', N'Nhân viên bán vé', 2, 'staff3', '123', '0902000003'),
(N'Ngô Văn Inh', N'Nhân viên bán vé', 2, 'staff4', '123', '0902000004'),
(N'Lý Thị Kim', N'Nhân viên kỹ thuật', 2, 'tech2', '123', '0902000005'),
(N'Đinh Văn Long', N'Quản lý Chi Nhánh', 3, 'admin3', '123456', '0903000001'),
(N'Trương Thị Mai', N'Quản lý Nhân Viên', 3, 'manager3', '123456', '0903000002'),
(N'Phan Văn Nam', N'Nhân viên bán vé', 3, 'staff5', '123', '0903000003'),
(N'Huỳnh Thị Oanh', N'Nhân viên bán vé', 3, 'staff6', '123', '0903000004'),
(N'Đặng Văn Phúc', N'Nhân viên kỹ thuật', 3, 'tech3', '123', '0903000005'),
(N'Nguyễn Thị Quỳnh', N'Quản lý Chi Nhánh', 4, 'admin4', '123456', '0904000001'),
(N'Trần Văn Sơn', N'Quản lý Nhân Viên', 4, 'manager4', '123456', '0904000002'),
(N'Lê Thị Tâm', N'Nhân viên bán vé', 4, 'staff7', '123', '0904000003'),
(N'Phạm Văn Uy', N'Nhân viên bán vé', 4, 'staff8', '123', '0904000004'),
(N'Hoàng Thị Vân', N'Nhân viên kỹ thuật', 4, 'tech4', '123', '0904000005'),
(N'Võ Văn Xuân', N'Quản lý Chi Nhánh', 5, 'admin5', '123456', '0905000001'),
(N'Đỗ Thị Yến', N'Quản lý Nhân Viên', 5, 'manager5', '123456', '0905000002'),
(N'Bùi Văn An', N'Nhân viên bán vé', 5, 'staff9', '123', '0905000003'),
(N'Ngô Thị Bình', N'Nhân viên bán vé', 5, 'staff10', '123', '0905000004'),
(N'Lý Văn Cường', N'Nhân viên kỹ thuật', 5, 'tech5', '123', '0905000005'),
(N'Đinh Thị Dung', N'Quản lý Chi Nhánh', 6, 'admin6', '123456', '0906000001'),
(N'Trương Văn Em', N'Quản lý Nhân Viên', 6, 'manager6', '123456', '0906000002'),
(N'Phan Thị Giang', N'Nhân viên bán vé', 6, 'staff11', '123', '0906000003'),
(N'Huỳnh Văn Hải', N'Nhân viên bán vé', 6, 'staff12', '123', '0906000004'),
(N'Đặng Thị Inh', N'Nhân viên kỹ thuật', 6, 'tech6', '123', '0906000005'),
(N'Nguyễn Văn Khoa', N'Quản lý Chi Nhánh', 7, 'admin7', '123456', '0907000001'),
(N'Trần Thị Lan', N'Quản lý Nhân Viên', 7, 'manager7', '123456', '0907000002'),
(N'Lê Văn Minh', N'Nhân viên bán vé', 7, 'staff13', '123', '0907000003'),
(N'Phạm Thị Ngọc', N'Nhân viên bán vé', 7, 'staff14', '123', '0907000004'),
(N'Hoàng Văn Phong', N'Nhân viên kỹ thuật', 7, 'tech7', '123', '0907000005'),
(N'Võ Thị Quỳnh', N'Quản lý Chi Nhánh', 8, 'admin8', '123456', '0908000001'),
(N'Đỗ Văn Sơn', N'Quản lý Nhân Viên', 8, 'manager8', '123456', '0908000002'),
(N'Bùi Thị Trang', N'Nhân viên bán vé', 8, 'staff15', '123', '0908000003'),
(N'Ngô Văn Uy', N'Nhân viên bán vé', 8, 'staff16', '123', '0908000004'),
(N'Lý Thị Vân', N'Nhân viên kỹ thuật', 8, 'tech8', '123', '0908000005');
GO
PRINT N'✓ Đã thêm 40 nhân viên';


-- =============================================
-- 8. TẠO GHẾ CHO TẤT CẢ PHÒNG CHIẾU
-- Sử dụng INSERT trực tiếp thay vì SP để đảm bảo GheID nhất quán
-- =============================================
PRINT N'Đang tạo ghế cho các phòng chiếu...';

-- Tạo ghế cho 24 phòng, mỗi phòng 10 hàng x 12 ghế = 120 ghế
-- Tổng: 24 x 120 = 2880 ghế (GheID từ 1 đến 2880)
DECLARE @PhongID INT, @Hang CHAR(1), @SoGhe INT, @LoaiGheID INT;

SET @PhongID = 1;
WHILE @PhongID <= 24
BEGIN
    SET @Hang = 'A';
    WHILE ASCII(@Hang) <= ASCII('J') -- 10 hàng A-J
    BEGIN
        SET @SoGhe = 1;
        WHILE @SoGhe <= 12 -- 12 ghế mỗi hàng
        BEGIN
            -- Xác định loại ghế
            IF @Hang IN ('H', 'I', 'J')
                SET @LoaiGheID = 3; -- Đôi (Sweetbox)
            ELSE IF @Hang IN ('F', 'G')
                SET @LoaiGheID = 2; -- VIP
            ELSE IF @Hang = 'E' AND @PhongID IN (3, 6, 11, 12, 18, 24)
                SET @LoaiGheID = 4; -- Premium cho phòng đặc biệt
            ELSE
                SET @LoaiGheID = 1; -- Thường
            
            INSERT INTO Ghe (PhongChieuID, LoaiGheID, HangGhe, SoGhe)
            VALUES (@PhongID, @LoaiGheID, @Hang, @SoGhe);
            
            SET @SoGhe = @SoGhe + 1;
        END
        SET @Hang = CHAR(ASCII(@Hang) + 1);
    END
    SET @PhongID = @PhongID + 1;
END
GO
PRINT N'✓ Đã tạo 2880 ghế cho 24 phòng chiếu';

-- =============================================
-- 9. SUẤT CHIẾU (Tạo cho 7 ngày)
-- =============================================
PRINT N'Đang tạo suất chiếu...';

DECLARE @Today DATE = CAST(GETDATE() AS DATE);
DECLARE @BaseDateTime DATETIME;

-- ===== NGÀY HÔM NAY =====
SET @BaseDateTime = CAST(@Today AS DATETIME);

INSERT INTO SuatChieu (PhimID, PhongChieuID, ThoiGianChieu, SoGheTrong) VALUES
-- CGV Vincom Đồng Khởi (Phòng 1, 2, 3)
(1, 1, DATEADD(HOUR, 9, @BaseDateTime), 120),
(9, 1, DATEADD(HOUR, 13, @BaseDateTime), 120),
(6, 1, DATEADD(HOUR, 16, @BaseDateTime), 120),
(2, 1, DATEADD(HOUR, 20, @BaseDateTime), 120),
(10, 2, DATEADD(HOUR, 10, @BaseDateTime), 80),
(12, 2, DATEADD(HOUR, 14, @BaseDateTime), 80),
(26, 2, DATEADD(HOUR, 17, @BaseDateTime), 80),
(14, 2, DATEADD(HOUR, 21, @BaseDateTime), 80),
(7, 3, DATEADD(HOUR, 11, @BaseDateTime), 200),
(8, 3, DATEADD(HOUR, 15, @BaseDateTime), 200),
(1, 3, DATEADD(HOUR, 19, @BaseDateTime), 200),
(6, 3, DATEADD(HOUR, 23, @BaseDateTime), 200),

-- CGV Crescent Mall (Phòng 4, 5, 6)
(3, 4, DATEADD(HOUR, 9, @BaseDateTime), 100),
(11, 4, DATEADD(HOUR, 12, @BaseDateTime), 100),
(4, 4, DATEADD(HOUR, 15, @BaseDateTime), 100),
(24, 4, DATEADD(HOUR, 19, @BaseDateTime), 100),
(13, 5, DATEADD(HOUR, 10, @BaseDateTime), 60),
(19, 5, DATEADD(HOUR, 14, @BaseDateTime), 60),
(28, 5, DATEADD(HOUR, 18, @BaseDateTime), 60),
(15, 5, DATEADD(HOUR, 21, @BaseDateTime), 60),
(1, 6, DATEADD(HOUR, 12, @BaseDateTime), 50),
(3, 6, DATEADD(HOUR, 16, @BaseDateTime), 50),
(4, 6, DATEADD(HOUR, 20, @BaseDateTime), 50),

-- CGV Aeon Mall Tân Phú (Phòng 7, 8, 9)
(5, 7, DATEADD(HOUR, 9, @BaseDateTime), 150),
(18, 7, DATEADD(HOUR, 12, @BaseDateTime), 150),
(21, 7, DATEADD(HOUR, 16, @BaseDateTime), 150),
(2, 7, DATEADD(HOUR, 20, @BaseDateTime), 150),
(9, 8, DATEADD(HOUR, 10, @BaseDateTime), 100),
(7, 8, DATEADD(HOUR, 14, @BaseDateTime), 100),
(6, 8, DATEADD(HOUR, 18, @BaseDateTime), 100),
(22, 8, DATEADD(HOUR, 22, @BaseDateTime), 100),
(1, 9, DATEADD(HOUR, 11, @BaseDateTime), 80),
(3, 9, DATEADD(HOUR, 15, @BaseDateTime), 80),
(4, 9, DATEADD(HOUR, 19, @BaseDateTime), 80),

-- CGV Landmark 81 (Phòng 10, 11, 12)
(26, 10, DATEADD(HOUR, 9, @BaseDateTime), 180),
(30, 10, DATEADD(HOUR, 12, @BaseDateTime), 180),
(19, 10, DATEADD(HOUR, 15, @BaseDateTime), 180),
(25, 10, DATEADD(HOUR, 18, @BaseDateTime), 180),
(17, 10, DATEADD(HOUR, 21, @BaseDateTime), 180),
(7, 11, DATEADD(HOUR, 10, @BaseDateTime), 250),
(8, 11, DATEADD(HOUR, 14, @BaseDateTime), 250),
(6, 11, DATEADD(HOUR, 18, @BaseDateTime), 250),
(1, 11, DATEADD(HOUR, 22, @BaseDateTime), 250),
(24, 12, DATEADD(HOUR, 13, @BaseDateTime), 40),
(25, 12, DATEADD(HOUR, 17, @BaseDateTime), 40),
(8, 12, DATEADD(HOUR, 21, @BaseDateTime), 40);
GO

-- ===== NGÀY MAI =====
DECLARE @Tomorrow DATETIME = DATEADD(DAY, 1, CAST(GETDATE() AS DATE));

INSERT INTO SuatChieu (PhimID, PhongChieuID, ThoiGianChieu, SoGheTrong) VALUES
(2, 1, DATEADD(HOUR, 9, @Tomorrow), 120),
(6, 1, DATEADD(HOUR, 13, @Tomorrow), 120),
(1, 1, DATEADD(HOUR, 17, @Tomorrow), 120),
(14, 1, DATEADD(HOUR, 21, @Tomorrow), 120),
(11, 2, DATEADD(HOUR, 10, @Tomorrow), 80),
(13, 2, DATEADD(HOUR, 14, @Tomorrow), 80),
(26, 2, DATEADD(HOUR, 18, @Tomorrow), 80),
(16, 2, DATEADD(HOUR, 22, @Tomorrow), 80),
(7, 3, DATEADD(HOUR, 10, @Tomorrow), 200),
(1, 3, DATEADD(HOUR, 14, @Tomorrow), 200),
(6, 3, DATEADD(HOUR, 18, @Tomorrow), 200),
(8, 3, DATEADD(HOUR, 22, @Tomorrow), 200),
(4, 4, DATEADD(HOUR, 9, @Tomorrow), 100),
(18, 4, DATEADD(HOUR, 13, @Tomorrow), 100),
(21, 4, DATEADD(HOUR, 17, @Tomorrow), 100),
(5, 4, DATEADD(HOUR, 21, @Tomorrow), 100),
(12, 5, DATEADD(HOUR, 10, @Tomorrow), 60),
(30, 5, DATEADD(HOUR, 14, @Tomorrow), 60),
(28, 5, DATEADD(HOUR, 18, @Tomorrow), 60),
(17, 5, DATEADD(HOUR, 22, @Tomorrow), 60),
(2, 6, DATEADD(HOUR, 11, @Tomorrow), 50),
(3, 6, DATEADD(HOUR, 15, @Tomorrow), 50),
(4, 6, DATEADD(HOUR, 19, @Tomorrow), 50),
(22, 7, DATEADD(HOUR, 9, @Tomorrow), 150),
(23, 7, DATEADD(HOUR, 12, @Tomorrow), 150),
(24, 7, DATEADD(HOUR, 16, @Tomorrow), 150),
(25, 7, DATEADD(HOUR, 20, @Tomorrow), 150),
(9, 8, DATEADD(HOUR, 10, @Tomorrow), 100),
(10, 8, DATEADD(HOUR, 14, @Tomorrow), 100),
(7, 8, DATEADD(HOUR, 18, @Tomorrow), 100),
(6, 8, DATEADD(HOUR, 22, @Tomorrow), 100);
GO

-- ===== NGÀY 2-6 =====
DECLARE @Day2 DATETIME = DATEADD(DAY, 2, CAST(GETDATE() AS DATE));
DECLARE @Day3 DATETIME = DATEADD(DAY, 3, CAST(GETDATE() AS DATE));
DECLARE @Day4 DATETIME = DATEADD(DAY, 4, CAST(GETDATE() AS DATE));
DECLARE @Day5 DATETIME = DATEADD(DAY, 5, CAST(GETDATE() AS DATE));
DECLARE @Day6 DATETIME = DATEADD(DAY, 6, CAST(GETDATE() AS DATE));

INSERT INTO SuatChieu (PhimID, PhongChieuID, ThoiGianChieu, SoGheTrong) VALUES
-- Day 2
(1, 1, DATEADD(HOUR, 9, @Day2), 120), (3, 1, DATEADD(HOUR, 13, @Day2), 120),
(5, 1, DATEADD(HOUR, 17, @Day2), 120), (2, 1, DATEADD(HOUR, 21, @Day2), 120),
(9, 2, DATEADD(HOUR, 10, @Day2), 80), (12, 2, DATEADD(HOUR, 14, @Day2), 80),
(26, 2, DATEADD(HOUR, 18, @Day2), 80), (15, 2, DATEADD(HOUR, 22, @Day2), 80),
(7, 3, DATEADD(HOUR, 11, @Day2), 200), (6, 3, DATEADD(HOUR, 15, @Day2), 200),
(8, 3, DATEADD(HOUR, 19, @Day2), 200), (1, 3, DATEADD(HOUR, 23, @Day2), 200),
(4, 4, DATEADD(HOUR, 9, @Day2), 100), (18, 4, DATEADD(HOUR, 13, @Day2), 100),
(21, 4, DATEADD(HOUR, 17, @Day2), 100), (24, 4, DATEADD(HOUR, 21, @Day2), 100),
(10, 5, DATEADD(HOUR, 10, @Day2), 60), (11, 5, DATEADD(HOUR, 14, @Day2), 60),
(13, 5, DATEADD(HOUR, 18, @Day2), 60), (16, 5, DATEADD(HOUR, 22, @Day2), 60),

-- Day 3
(2, 1, DATEADD(HOUR, 9, @Day3), 120), (4, 1, DATEADD(HOUR, 13, @Day3), 120),
(6, 1, DATEADD(HOUR, 17, @Day3), 120), (1, 1, DATEADD(HOUR, 21, @Day3), 120),
(10, 2, DATEADD(HOUR, 10, @Day3), 80), (11, 2, DATEADD(HOUR, 14, @Day3), 80),
(19, 2, DATEADD(HOUR, 18, @Day3), 80), (14, 2, DATEADD(HOUR, 22, @Day3), 80),
(1, 3, DATEADD(HOUR, 11, @Day3), 200), (7, 3, DATEADD(HOUR, 15, @Day3), 200),
(6, 3, DATEADD(HOUR, 19, @Day3), 200), (8, 3, DATEADD(HOUR, 23, @Day3), 200),
(3, 4, DATEADD(HOUR, 9, @Day3), 100), (5, 4, DATEADD(HOUR, 13, @Day3), 100),
(22, 4, DATEADD(HOUR, 17, @Day3), 100), (25, 4, DATEADD(HOUR, 21, @Day3), 100),
(12, 5, DATEADD(HOUR, 10, @Day3), 60), (30, 5, DATEADD(HOUR, 14, @Day3), 60),
(28, 5, DATEADD(HOUR, 18, @Day3), 60), (17, 5, DATEADD(HOUR, 22, @Day3), 60),

-- Day 4
(1, 1, DATEADD(HOUR, 9, @Day4), 120), (2, 1, DATEADD(HOUR, 13, @Day4), 120),
(3, 1, DATEADD(HOUR, 17, @Day4), 120), (4, 1, DATEADD(HOUR, 21, @Day4), 120),
(9, 2, DATEADD(HOUR, 10, @Day4), 80), (13, 2, DATEADD(HOUR, 14, @Day4), 80),
(26, 2, DATEADD(HOUR, 18, @Day4), 80), (16, 2, DATEADD(HOUR, 22, @Day4), 80),
(6, 3, DATEADD(HOUR, 11, @Day4), 200), (7, 3, DATEADD(HOUR, 15, @Day4), 200),
(8, 3, DATEADD(HOUR, 19, @Day4), 200), (1, 3, DATEADD(HOUR, 23, @Day4), 200),
(5, 4, DATEADD(HOUR, 9, @Day4), 100), (18, 4, DATEADD(HOUR, 13, @Day4), 100),
(20, 4, DATEADD(HOUR, 17, @Day4), 100), (21, 4, DATEADD(HOUR, 21, @Day4), 100),
(10, 5, DATEADD(HOUR, 10, @Day4), 60), (11, 5, DATEADD(HOUR, 14, @Day4), 60),
(12, 5, DATEADD(HOUR, 18, @Day4), 60), (15, 5, DATEADD(HOUR, 22, @Day4), 60),

-- Day 5
(3, 1, DATEADD(HOUR, 9, @Day5), 120), (4, 1, DATEADD(HOUR, 13, @Day5), 120),
(5, 1, DATEADD(HOUR, 17, @Day5), 120), (2, 1, DATEADD(HOUR, 21, @Day5), 120),
(11, 2, DATEADD(HOUR, 10, @Day5), 80), (12, 2, DATEADD(HOUR, 14, @Day5), 80),
(19, 2, DATEADD(HOUR, 18, @Day5), 80), (17, 2, DATEADD(HOUR, 22, @Day5), 80),
(7, 3, DATEADD(HOUR, 11, @Day5), 200), (8, 3, DATEADD(HOUR, 15, @Day5), 200),
(1, 3, DATEADD(HOUR, 19, @Day5), 200), (6, 3, DATEADD(HOUR, 23, @Day5), 200),
(22, 4, DATEADD(HOUR, 9, @Day5), 100), (23, 4, DATEADD(HOUR, 13, @Day5), 100),
(24, 4, DATEADD(HOUR, 17, @Day5), 100), (25, 4, DATEADD(HOUR, 21, @Day5), 100),
(13, 5, DATEADD(HOUR, 10, @Day5), 60), (30, 5, DATEADD(HOUR, 14, @Day5), 60),
(28, 5, DATEADD(HOUR, 18, @Day5), 60), (29, 5, DATEADD(HOUR, 22, @Day5), 60),

-- Day 6
(1, 1, DATEADD(HOUR, 9, @Day6), 120), (6, 1, DATEADD(HOUR, 13, @Day6), 120),
(2, 1, DATEADD(HOUR, 17, @Day6), 120), (3, 1, DATEADD(HOUR, 21, @Day6), 120),
(9, 2, DATEADD(HOUR, 10, @Day6), 80), (10, 2, DATEADD(HOUR, 14, @Day6), 80),
(26, 2, DATEADD(HOUR, 18, @Day6), 80), (14, 2, DATEADD(HOUR, 22, @Day6), 80),
(8, 3, DATEADD(HOUR, 11, @Day6), 200), (7, 3, DATEADD(HOUR, 15, @Day6), 200),
(6, 3, DATEADD(HOUR, 19, @Day6), 200), (1, 3, DATEADD(HOUR, 23, @Day6), 200),
(4, 4, DATEADD(HOUR, 9, @Day6), 100), (5, 4, DATEADD(HOUR, 13, @Day6), 100),
(18, 4, DATEADD(HOUR, 17, @Day6), 100), (21, 4, DATEADD(HOUR, 21, @Day6), 100),
(11, 5, DATEADD(HOUR, 10, @Day6), 60), (12, 5, DATEADD(HOUR, 14, @Day6), 60),
(19, 5, DATEADD(HOUR, 18, @Day6), 60), (16, 5, DATEADD(HOUR, 22, @Day6), 60);
GO

PRINT N'✓ Đã tạo 166 suất chiếu cho 7 ngày';


-- =============================================
-- 10. ĐẶT VÉ MẪU (50 đơn đặt vé)
-- =============================================
PRINT N'Đang tạo đơn đặt vé mẫu...';

INSERT INTO DatVe (KhachHangID, SuatChieuID, ThoiGianDat, TongTien, TrangThai) VALUES
-- Đơn đã thanh toán (1-15)
(1, 1, DATEADD(HOUR, -2, GETDATE()), 0, N'Đã thanh toán'),
(2, 2, DATEADD(HOUR, -3, GETDATE()), 0, N'Đã thanh toán'),
(3, 3, DATEADD(HOUR, -4, GETDATE()), 0, N'Đã thanh toán'),
(4, 4, DATEADD(HOUR, -5, GETDATE()), 0, N'Đã thanh toán'),
(5, 5, DATEADD(HOUR, -6, GETDATE()), 0, N'Đã thanh toán'),
(6, 6, DATEADD(HOUR, -7, GETDATE()), 0, N'Đã thanh toán'),
(7, 7, DATEADD(HOUR, -8, GETDATE()), 0, N'Đã thanh toán'),
(8, 8, DATEADD(HOUR, -9, GETDATE()), 0, N'Đã thanh toán'),
(9, 9, DATEADD(HOUR, -10, GETDATE()), 0, N'Đã thanh toán'),
(10, 10, DATEADD(HOUR, -11, GETDATE()), 0, N'Đã thanh toán'),
(11, 11, DATEADD(HOUR, -12, GETDATE()), 0, N'Đã thanh toán'),
(12, 12, DATEADD(HOUR, -13, GETDATE()), 0, N'Đã thanh toán'),
(13, 13, DATEADD(HOUR, -14, GETDATE()), 0, N'Đã thanh toán'),
(14, 14, DATEADD(HOUR, -15, GETDATE()), 0, N'Đã thanh toán'),
(15, 15, DATEADD(HOUR, -16, GETDATE()), 0, N'Đã thanh toán'),

-- Đơn chờ thanh toán (16-25)
(16, 16, DATEADD(MINUTE, -30, GETDATE()), 0, N'Chờ thanh toán'),
(17, 17, DATEADD(MINUTE, -45, GETDATE()), 0, N'Chờ thanh toán'),
(18, 18, DATEADD(MINUTE, -60, GETDATE()), 0, N'Chờ thanh toán'),
(19, 19, DATEADD(MINUTE, -90, GETDATE()), 0, N'Chờ thanh toán'),
(20, 20, DATEADD(MINUTE, -120, GETDATE()), 0, N'Chờ thanh toán'),
(21, 21, DATEADD(MINUTE, -15, GETDATE()), 0, N'Chờ thanh toán'),
(22, 22, DATEADD(MINUTE, -20, GETDATE()), 0, N'Chờ thanh toán'),
(23, 23, DATEADD(MINUTE, -25, GETDATE()), 0, N'Chờ thanh toán'),
(24, 24, DATEADD(MINUTE, -35, GETDATE()), 0, N'Chờ thanh toán'),
(25, 25, DATEADD(MINUTE, -40, GETDATE()), 0, N'Chờ thanh toán'),

-- Đơn đã hủy (26-35)
(26, 1, DATEADD(DAY, -1, GETDATE()), 0, N'Đã hủy'),
(27, 2, DATEADD(DAY, -1, GETDATE()), 0, N'Đã hủy'),
(28, 3, DATEADD(DAY, -2, GETDATE()), 0, N'Đã hủy'),
(29, 4, DATEADD(DAY, -2, GETDATE()), 0, N'Đã hủy'),
(30, 5, DATEADD(DAY, -3, GETDATE()), 0, N'Đã hủy'),
(31, 6, DATEADD(DAY, -3, GETDATE()), 0, N'Đã hủy'),
(32, 7, DATEADD(DAY, -4, GETDATE()), 0, N'Đã hủy'),
(33, 8, DATEADD(DAY, -4, GETDATE()), 0, N'Đã hủy'),
(34, 9, DATEADD(DAY, -5, GETDATE()), 0, N'Đã hủy'),
(35, 10, DATEADD(DAY, -5, GETDATE()), 0, N'Đã hủy'),

-- Đơn đã sử dụng (36-50)
(36, 1, DATEADD(DAY, -7, GETDATE()), 0, N'Đã sử dụng'),
(37, 2, DATEADD(DAY, -7, GETDATE()), 0, N'Đã sử dụng'),
(38, 3, DATEADD(DAY, -6, GETDATE()), 0, N'Đã sử dụng'),
(39, 4, DATEADD(DAY, -6, GETDATE()), 0, N'Đã sử dụng'),
(40, 5, DATEADD(DAY, -5, GETDATE()), 0, N'Đã sử dụng'),
(1, 6, DATEADD(DAY, -5, GETDATE()), 0, N'Đã sử dụng'),
(2, 7, DATEADD(DAY, -4, GETDATE()), 0, N'Đã sử dụng'),
(3, 8, DATEADD(DAY, -4, GETDATE()), 0, N'Đã sử dụng'),
(4, 9, DATEADD(DAY, -3, GETDATE()), 0, N'Đã sử dụng'),
(5, 10, DATEADD(DAY, -3, GETDATE()), 0, N'Đã sử dụng');
GO

PRINT N'✓ Đã tạo 50 đơn đặt vé';

-- =============================================
-- 11. VÉ CHI TIẾT (Sử dụng GheID chính xác)
-- Phòng 1: GheID 1-120, Phòng 2: GheID 121-240, ...
-- =============================================
PRINT N'Đang tạo vé chi tiết...';

DECLARE @GiaCoban MONEY = 75000;

-- Vé cho đơn 1-15 (Đã thanh toán)
-- Đơn 1: Phòng 1, 2 vé thường (hàng A)
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (1, 1, @GiaCoban), (1, 2, @GiaCoban);
-- Đơn 2: Phòng 1, 3 vé (2 thường + 1 VIP hàng F)
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (2, 3, @GiaCoban), (2, 4, @GiaCoban), (2, 61, @GiaCoban + 30000);
-- Đơn 3: Phòng 1, 4 vé thường
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (3, 5, @GiaCoban), (3, 6, @GiaCoban), (3, 7, @GiaCoban), (3, 8, @GiaCoban);
-- Đơn 4: Phòng 1, 2 vé VIP (hàng F)
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (4, 62, @GiaCoban + 30000), (4, 63, @GiaCoban + 30000);
-- Đơn 5: Phòng 2, 2 vé Đôi (hàng H) - GheID 121-240 cho phòng 2
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (5, 205, @GiaCoban + 60000), (5, 206, @GiaCoban + 60000);
-- Đơn 6: Phòng 2, 3 vé thường
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (6, 121, @GiaCoban), (6, 122, @GiaCoban), (6, 123, @GiaCoban);
-- Đơn 7: Phòng 2, 2 vé VIP
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (7, 181, @GiaCoban + 30000), (7, 182, @GiaCoban + 30000);
-- Đơn 8: Phòng 2, 4 vé (gia đình)
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (8, 124, @GiaCoban), (8, 125, @GiaCoban), (8, 126, @GiaCoban), (8, 127, @GiaCoban);
-- Đơn 9: Phòng 3 (IMAX), 2 vé Premium (hàng E) - GheID 241-360 cho phòng 3
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (9, 289, @GiaCoban + 50000), (9, 290, @GiaCoban + 50000);
-- Đơn 10: Phòng 3, 3 vé thường
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (10, 241, @GiaCoban), (10, 242, @GiaCoban), (10, 243, @GiaCoban);
-- Đơn 11: Phòng 3, 2 vé VIP
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (11, 301, @GiaCoban + 30000), (11, 302, @GiaCoban + 30000);
-- Đơn 12: Phòng 3, 2 vé Đôi
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (12, 325, @GiaCoban + 60000), (12, 326, @GiaCoban + 60000);
-- Đơn 13: Phòng 4, 3 vé thường - GheID 361-480 cho phòng 4
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (13, 361, @GiaCoban), (13, 362, @GiaCoban), (13, 363, @GiaCoban);
-- Đơn 14: Phòng 4, 2 vé VIP
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (14, 421, @GiaCoban + 30000), (14, 422, @GiaCoban + 30000);
-- Đơn 15: Phòng 4, 4 vé (nhóm bạn)
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (15, 364, @GiaCoban), (15, 365, @GiaCoban), (15, 366, @GiaCoban), (15, 367, @GiaCoban);

-- Vé cho đơn 16-25 (Chờ thanh toán)
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (16, 481, @GiaCoban), (16, 482, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (17, 483, @GiaCoban), (17, 484, @GiaCoban), (17, 485, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (18, 486, @GiaCoban), (18, 487, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (19, 541, @GiaCoban + 30000), (19, 542, @GiaCoban + 30000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (20, 565, @GiaCoban + 60000), (20, 566, @GiaCoban + 60000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (21, 601, @GiaCoban), (21, 602, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (22, 661, @GiaCoban + 30000), (22, 662, @GiaCoban + 30000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (23, 603, @GiaCoban), (23, 604, @GiaCoban), (23, 605, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (24, 721, @GiaCoban), (24, 722, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (25, 723, @GiaCoban), (25, 724, @GiaCoban);

-- Vé cho đơn 26-35 (Đã hủy)
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (26, 9, @GiaCoban), (26, 10, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (27, 11, @GiaCoban), (27, 12, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (28, 13, @GiaCoban), (28, 14, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (29, 64, @GiaCoban + 30000), (29, 65, @GiaCoban + 30000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (30, 207, @GiaCoban + 60000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (31, 128, @GiaCoban), (31, 129, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (32, 183, @GiaCoban + 30000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (33, 130, @GiaCoban), (33, 131, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (34, 291, @GiaCoban + 50000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (35, 244, @GiaCoban), (35, 245, @GiaCoban);

-- Vé cho đơn 36-45 (Đã sử dụng)
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (36, 15, @GiaCoban), (36, 16, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (37, 17, @GiaCoban), (37, 18, @GiaCoban), (37, 19, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (38, 20, @GiaCoban), (38, 21, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (39, 66, @GiaCoban + 30000), (39, 67, @GiaCoban + 30000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (40, 208, @GiaCoban + 60000), (40, 209, @GiaCoban + 60000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (41, 132, @GiaCoban), (41, 133, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (42, 184, @GiaCoban + 30000), (42, 185, @GiaCoban + 30000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (43, 134, @GiaCoban), (43, 135, @GiaCoban), (43, 136, @GiaCoban), (43, 137, @GiaCoban);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (44, 292, @GiaCoban + 50000), (44, 293, @GiaCoban + 50000);
INSERT INTO Ve (DatVeID, GheID, GiaTien) VALUES (45, 246, @GiaCoban), (45, 247, @GiaCoban);
GO

PRINT N'✓ Đã tạo 120+ vé chi tiết';

-- =============================================
-- 12. THANH TOÁN
-- =============================================
PRINT N'Đang tạo thanh toán...';

-- Cập nhật tổng tiền cho tất cả đơn đặt vé
UPDATE DatVe SET TongTien = (
    SELECT ISNULL(SUM(GiaTien), 0) FROM Ve WHERE Ve.DatVeID = DatVe.DatVeID
);
GO

-- Thanh toán cho đơn 1-15 (Đã thanh toán)
INSERT INTO ThanhToan (DatVeID, PhuongThucThanhToan, SoTien, ThoiGianThanhToan)
SELECT DatVeID, 
    CASE 
        WHEN DatVeID % 4 = 0 THEN N'Tiền mặt'
        WHEN DatVeID % 4 = 1 THEN N'Thẻ tín dụng'
        WHEN DatVeID % 4 = 2 THEN N'Momo'
        ELSE N'ZaloPay'
    END,
    TongTien,
    DATEADD(MINUTE, 5, ThoiGianDat)
FROM DatVe WHERE DatVeID BETWEEN 1 AND 15;

-- Thanh toán cho đơn 36-45 (Đã sử dụng)
INSERT INTO ThanhToan (DatVeID, PhuongThucThanhToan, SoTien, ThoiGianThanhToan)
SELECT DatVeID, 
    CASE 
        WHEN DatVeID % 5 = 0 THEN N'Tiền mặt'
        WHEN DatVeID % 5 = 1 THEN N'Thẻ tín dụng'
        WHEN DatVeID % 5 = 2 THEN N'Momo'
        WHEN DatVeID % 5 = 3 THEN N'ZaloPay'
        ELSE N'VNPay'
    END,
    TongTien,
    DATEADD(MINUTE, 10, ThoiGianDat)
FROM DatVe WHERE DatVeID BETWEEN 36 AND 45;
GO

PRINT N'✓ Đã tạo thanh toán';

-- =============================================
-- 13. CẬP NHẬT SỐ GHẾ TRỐNG
-- =============================================
PRINT N'Đang cập nhật số ghế trống...';

UPDATE SuatChieu SET SoGheTrong = SoGheTrong - (
    SELECT COUNT(*) FROM Ve V
    JOIN DatVe DV ON V.DatVeID = DV.DatVeID
    WHERE DV.SuatChieuID = SuatChieu.SuatChieuID
    AND DV.TrangThai IN (N'Đã thanh toán', N'Chờ thanh toán')
);
GO

PRINT N'✓ Đã cập nhật số ghế trống';

-- =============================================
-- HOÀN THÀNH
-- =============================================
PRINT N'';
PRINT N'===========================================';
PRINT N'  ✅ THÊM DỮ LIỆU MẪU HOÀN TẤT!';
PRINT N'===========================================';
PRINT N'';
PRINT N'📊 THỐNG KÊ DỮ LIỆU:';
PRINT N'   - 4 Loại ghế';
PRINT N'   - 12 Thể loại phim';
PRINT N'   - 8 Chi nhánh rạp';
PRINT N'   - 50 Khách hàng';
PRINT N'   - 30 Phim';
PRINT N'   - 24 Phòng chiếu';
PRINT N'   - 40 Nhân viên';
PRINT N'   - 2880 Ghế (24 phòng x 120 ghế)';
PRINT N'   - 166 Suất chiếu (7 ngày)';
PRINT N'   - 50 Đơn đặt vé';
PRINT N'   - 120+ Vé chi tiết';
PRINT N'   - 25 Thanh toán';
PRINT N'';
PRINT N'🔐 TÀI KHOẢN ĐĂNG NHẬP:';
PRINT N'   - admin / 123456 (Quản lý Chi Nhánh)';
PRINT N'   - manager1 / 123456 (Quản lý Nhân Viên)';
PRINT N'   - staff1 / 123 (Nhân viên bán vé)';
PRINT N'===========================================';
GO

-- =============================================
-- QUERIES KIỂM TRA DỮ LIỆU
-- =============================================
/*
-- Kiểm tra số lượng dữ liệu
SELECT 'LoaiGhe' AS Bang, COUNT(*) AS SoLuong FROM LoaiGhe
UNION ALL SELECT 'TheLoai', COUNT(*) FROM TheLoai
UNION ALL SELECT 'ChiNhanh', COUNT(*) FROM ChiNhanh
UNION ALL SELECT 'KhachHang', COUNT(*) FROM KhachHang
UNION ALL SELECT 'Phim', COUNT(*) FROM Phim
UNION ALL SELECT 'PhongChieu', COUNT(*) FROM PhongChieu
UNION ALL SELECT 'NhanVien', COUNT(*) FROM NhanVien
UNION ALL SELECT 'Ghe', COUNT(*) FROM Ghe
UNION ALL SELECT 'SuatChieu', COUNT(*) FROM SuatChieu
UNION ALL SELECT 'DatVe', COUNT(*) FROM DatVe
UNION ALL SELECT 'Ve', COUNT(*) FROM Ve
UNION ALL SELECT 'ThanhToan', COUNT(*) FROM ThanhToan;

-- Kiểm tra GheID theo phòng
SELECT PhongChieuID, MIN(GheID) AS MinGheID, MAX(GheID) AS MaxGheID, COUNT(*) AS SoGhe
FROM Ghe GROUP BY PhongChieuID ORDER BY PhongChieuID;
*/
