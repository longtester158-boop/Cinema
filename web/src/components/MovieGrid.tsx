import { useState, useEffect } from 'react';
import { Film, Calendar } from 'lucide-react';
import api from '../services/api';

interface MovieGridProps {
  onSelectMovie: (movie: any) => void;
  comingSoon?: boolean;
}

export function MovieGrid({ onSelectMovie, comingSoon = false }: MovieGridProps) {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const response = await api.getMovies();
      if (response.success) {
        const allMovies = response.data || [];
        // Filter movies based on release date
        const today = new Date();
        const filtered = comingSoon 
          ? allMovies.filter((m: any) => new Date(m.NgayCongChieu) > today)
          : allMovies.filter((m: any) => new Date(m.NgayCongChieu) <= today);
        setMovies(filtered);
      }
    } catch (error) {
      console.error('Lỗi tải phim:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-white text-center py-8">Đang tải phim...</div>;
  }

  const displayMovies = movies;
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {displayMovies.length === 0 ? (
        <div className="col-span-4 text-center text-neutral-400 py-8">
          {comingSoon ? 'Chưa có phim sắp chiếu' : 'Chưa có phim đang chiếu'}
        </div>
      ) : (
        displayMovies.map((movie) => (
          <div
            key={movie.PhimID}
            className="bg-neutral-800 rounded-lg overflow-hidden hover:ring-2 hover:ring-red-600 transition-all cursor-pointer group"
            onClick={() => onSelectMovie(movie)}
          >
            <div className="relative h-64 overflow-hidden bg-neutral-700">
              <img
                src={movie.Poster || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400'}
                alt={movie.TenPhim}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400';
                }}
                loading="lazy"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`px-2 py-1 text-xs rounded ${
                  movie.PhanLoai === 'P' ? 'bg-green-600' :
                  movie.PhanLoai === 'R13' ? 'bg-yellow-600' :
                  movie.PhanLoai === 'R16' ? 'bg-orange-600' :
                  'bg-red-600'
                } text-white`}>
                  {movie.PhanLoai}
                </span>
                <span className="px-2 py-1 text-xs bg-black/70 text-white rounded">
                  {movie.TenTheLoai}
                </span>
              </div>
              {comingSoon && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-center">
                    <Calendar className="size-8 text-white mx-auto mb-2" />
                    <p className="text-white">Khởi chiếu</p>
                    <p className="text-yellow-600">{new Date(movie.NgayCongChieu).toLocaleDateString('vi-VN')}</p>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="text-white mb-2 line-clamp-1">{movie.TenPhim}</h3>
              <p className="text-neutral-400 text-sm mb-4">{movie.ThoiLuongPhut} phút</p>
              {comingSoon ? (
                <div className="w-full py-2 bg-neutral-700 text-neutral-400 rounded text-center text-sm">
                  Khởi chiếu: {new Date(movie.NgayCongChieu).toLocaleDateString('vi-VN')}
                </div>
              ) : (
                <button className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors">
                  MUA VÉ
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}