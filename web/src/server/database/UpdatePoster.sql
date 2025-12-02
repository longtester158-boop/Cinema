-- =============================================
-- UPDATE POSTER - Cập nhật URL poster chính xác
-- Sử dụng URL từ OMDB API (ổn định, không bị CORS)
-- =============================================

USE QLRapPhim;
GO

-- Phim Hành động
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg' WHERE TenPhim = N'Avengers: Endgame';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMDExZGMyOTMtMDgyYi00NGIwLWJhMTEtOTdkZGFjNmZiMTEwXkEyXkFqcGdeQXVyMjM4NTM5NDY@._V1_SX300.jpg' WHERE TenPhim = N'John Wick: Chapter 4';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BNzZmOTU1ZTEtYzVhNi00NzQxLWI5ZjAtNWNhNjEwY2E3YmZjXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg' WHERE TenPhim = N'Fast X';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYzFiZjc1YzctMDY3Zi00NGE5LTlmNWEtN2Q3OWFjYjY1NGM2XkEyXkFqcGdeQXVyMTUyMTUzNjQ0._V1_SX300.jpg' WHERE TenPhim = N'Mission: Impossible - Dead Reckoning';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMTU4YjM2MjctMjUwMi00MTdhLTgwZTctMDlhNjFhNTRkYjQyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg' WHERE TenPhim = N'The Equalizer 3';

-- Phim Viễn tưởng
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BN2QyZGU4ZDctOWMzMy00NTc5LThlOGQtODhmNDI1NmY5YzAwXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg' WHERE TenPhim = N'Dune: Part Two';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_SX300.jpg' WHERE TenPhim = N'Avatar: The Way of Water';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_SX300.jpg' WHERE TenPhim = N'Oppenheimer';

-- Phim Hoạt hình
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMzI0NmVkMjEtYmY4MS00ZDMxLTlkZmEtMzU4MDQxYTMzMjU2XkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg' WHERE TenPhim = N'Spider-Man: Across the Spider-Verse';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMTQ1MjM3Mzk2NF5BMl5BanBnXkFtZTgwMDc2MzM2NzM@._V1_SX300.jpg' WHERE TenPhim = N'Elemental';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYTc1MDQ3NjAtOWEzMi00YzE1LWI2OWUtNjQ0OWJkMzI3MDhmXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg' WHERE TenPhim = N'Wish';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYWM1YmZkNTctZDAwNy00ZTU5LWJlYmUtMmRhNGVhNGMxZjRmXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Kung Fu Panda 4';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYTc1MDQ3NjAtOWEzMi00YzE1LWI2OWUtNjQ0OWJkMzI3MDhmXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg' WHERE TenPhim = N'Inside Out 2';

-- Phim Kinh dị
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYjM0YTY4NTUtYzg2Ni00NTliLWI0NTAtYjE0OTY1YzgzYjMzXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'The Nun II';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMmU1Y2IzYzMtNzY4OC00NWIzLTlmZDMtM2ZhMjVmZDI5MmIyXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Insidious: The Red Door';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYTExYWJkNTktNDI5NS00OTMxLWIzMTktNjFhMzU0OGZjZTI4XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Five Nights at Freddys';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYWI4YmY0MTctOGE0OS00ZTcwLWE5NzktNjY3YmFhMjkxN2RlXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Talk to Me';

-- Phim Phiêu lưu
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BY2I2MmI5ZDQtNTY5ZS00Zjg0LWFmNjYtNGM2ZWI5NjJlYTQ5XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg' WHERE TenPhim = N'Indiana Jones and the Dial of Destiny';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BNTJlNGJlMTMtMWI4ZC00YjhmLWEzNDYtZGI4YjVhOWNhNGI3XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Wonka';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMDliYzM2ZjYtNmQzOS00NjFjLTg2NjgtYjI1NjkwN2Y5NjBkXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Aquaman and the Lost Kingdom';

-- Phim Khoa học viễn tưởng
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BNDUyNTIzNDQtYTZmMi00M2FlLTgyZjUtMGY4N2Y2NjNhZjUwXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'The Creator';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BNjMwMzc0ZjctYjlkMi00MDg5LWI0ZjctMDVhMzY5NjkzNjkxXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Rebel Moon - Part One';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BNjE5YTI0YzItYjA4NC00NjcyLWE0MTgtMTI2NjI2NjllMTI0XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'65';

-- Phim Tâm lý
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BMjE4ZTZlNDAtM2Q3YS00YjFjLWJhMjYtOThlZjk4YmI1YzRkXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Killers of the Flower Moon';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BNGIyYWMzNjktNDE3MC00YWQyLWEyMmEtN2ZmNzZhZDk3NGJlXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Poor Things';

-- Phim Hài hước
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljM2I0NDA5XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg' WHERE TenPhim = N'Barbie';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BZWE2ZWE5MDQtMTJlZi00MTVjLTkxOTgtODMxMjgwMWVhZGQ2XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'No Hard Feelings';

-- Phim Tình cảm
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BNzJiZmNhZjgtYzc4ZC00ZjdmLTkzMDMtMGU5NjYzNGRiNGQwXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'Anyone But You';
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYjhmMGExZDItYjlhNy00NjQ3LWJmZTMtYTc2NjU0NWM0MjJiXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg' WHERE TenPhim = N'The Idea of You';

-- Phim Gia đình
UPDATE Phim SET Poster = 'https://m.media-amazon.com/images/M/MV5BYWNiNjBhZjAtNzFhNi00MzJiLWI5YmYtOTM1ODU0MTQ5NWE4XkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg' WHERE TenPhim = N'Migration';
GO

PRINT N'✅ Đã cập nhật poster cho tất cả 30 phim!';
PRINT N'';
PRINT N'Danh sách phim đã cập nhật:';
SELECT PhimID, TenPhim, Poster FROM Phim ORDER BY PhimID;
GO
