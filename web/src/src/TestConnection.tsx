import { useEffect, useState } from 'react';
import api from './services/api';

export default function TestConnection() {
  const [status, setStatus] = useState<string>('Đang kiểm tra...');
  const [movies, setMovies] = useState<any[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    async function testConnection() {
      try {
        // Test 1: Health check
        const healthResponse = await api.healthCheck();
        if (healthResponse.success) {
          setStatus('✅ Kết nối backend thành công!');
        }

        // Test 2: Lấy danh sách phim từ SQL
        const moviesResponse = await api.getMovies();
        if (moviesResponse.success) {
          setMovies(moviesResponse.data || []);
        }
      } catch (err: any) {
        setStatus('❌ Lỗi kết nối');
        setError(err.message);
      }
    }

    testConnection();
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl mb-6">🧪 Test Kết Nối SQL Server</h1>
        
        {/* Status */}
        <div className="bg-neutral-900 p-6 rounded-lg mb-6">
          <h2 className="text-xl mb-2">Trạng thái:</h2>
          <p className="text-2xl">{status}</p>
          {error && (
            <p className="text-red-500 mt-2">Lỗi: {error}</p>
          )}
        </div>

        {/* Movies from database */}
        <div className="bg-neutral-900 p-6 rounded-lg">
          <h2 className="text-xl mb-4">📽️ Danh sách phim từ SQL Server:</h2>
          
          {movies.length === 0 ? (
            <p className="text-neutral-400">
              Chưa có phim nào. Vui lòng chạy SQL script để thêm dữ liệu mẫu.
            </p>
          ) : (
            <div className="space-y-4">
              {movies.map((movie) => (
                <div 
                  key={movie.MaPhim} 
                  className="bg-neutral-800 p-4 rounded border border-neutral-700"
                >
                  <h3 className="text-lg text-[#E50914]">{movie.TenPhim}</h3>
                  <p className="text-neutral-400">Đạo diễn: {movie.DaoDien}</p>
                  <p className="text-neutral-400">Thể loại: {movie.TheLoai}</p>
                  <p className="text-neutral-400">Thời lượng: {movie.ThoiLuong} phút</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-6 bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg">
          <h3 className="text-blue-400 mb-2">📝 Hướng dẫn:</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-neutral-300">
            <li>Đảm bảo SQL Server đang chạy</li>
            <li>Kiểm tra file <code>server/.env</code> có thông tin đúng</li>
            <li>Chạy SQL script trong <code>README_SQL_SETUP.md</code></li>
            <li>Khởi động backend: <code>npm run server:dev</code></li>
            <li>Nếu thấy danh sách phim ở trên → Thành công! 🎉</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
