import { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Star, Ticket, Play } from 'lucide-react';
import { BookingModal } from './BookingModal';
import { TrailerModal } from './TrailerModal';
import api from '../services/api';

interface MovieDetailProps {
  movie: any;
  onBack: () => void;
  currentUser: any;
  onShowLoginRequired: () => void;
}

interface Showtime {
  SuatChieuID: number;
  ThoiGianChieu: string;
  TenChiNhanh: string;
  TenPhong: string;
  LoaiManHinh: string;
  SoGheTrong: number;
}

export function MovieDetail({ movie, onBack, currentUser, onShowLoginRequired }: MovieDetailProps) {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [loading, setLoading] = useState(false);

  // Tạo danh sách 7 ngày tới
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  useEffect(() => {
    if (selectedDate) {
      loadShowtimes();
    }
  }, [selectedDate, movie.PhimID]);

  useEffect(() => {
    // Mặc định chọn ngày hôm nay
    setSelectedDate(dates[0]);
  }, []);

  const loadShowtimes = async () => {
    try {
      setLoading(true);
      const res = await api.getShowtimes({ movieId: movie.PhimID, date: selectedDate });
      if (res.success) {
        setShowtimes(res.data || []);
      }
    } catch (error) {
      console.error('Lỗi tải suất chiếu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = () => {
    if (!currentUser) {
      onShowLoginRequired();
    } else {
      setShowBookingModal(true);
    }
  };

  // Nhóm suất chiếu theo chi nhánh
  const showtimesByBranch = showtimes.reduce((acc, st) => {
    if (!acc[st.TenChiNhanh]) acc[st.TenChiNhanh] = [];
    acc[st.TenChiNhanh].push(st);
    return acc;
  }, {} as Record<string, Showtime[]>);


  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Hero Section */}
      <div className="relative h-[500px] bg-gradient-to-b from-neutral-900 to-[#1a1a1a]">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${movie.Poster || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200'})` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 h-full">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white hover:text-neutral-300 transition-colors pt-6"
          >
            <ArrowLeft className="size-5" />
            <span>Quay lại</span>
          </button>
          <div className="flex items-end h-full pb-12">
            <div className="flex gap-8">
              <img
                src={movie.Poster || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300'}
                alt={movie.TenPhim}
                className="w-64 h-96 object-cover rounded-lg shadow-2xl bg-neutral-700"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300';
                }}
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
              <div className="flex-1">
                <h1 className="text-white text-4xl md:text-5xl mb-4">{movie.TenPhim}</h1>
                <div className="flex items-center gap-4 mb-4 flex-wrap">
                  <span className="px-3 py-1 bg-yellow-600 text-white rounded">{movie.PhanLoai || 'P'}</span>
                  <span className="text-neutral-400 flex items-center gap-2">
                    <Clock className="size-4" />
                    {movie.ThoiLuongPhut || 120} phút
                  </span>
                  <span className="text-neutral-400">{movie.TenTheLoai}</span>
                </div>
                <div className="flex items-center gap-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="size-5 fill-yellow-500 text-yellow-500" />
                  ))}
                  <span className="text-neutral-400 ml-2">8.5/10</span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleBooking}
                    className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                  >
                    <Ticket className="size-5" />
                    ĐẶT VÉ NGAY
                  </button>
                  {movie.Trailer && (
                    <button
                      onClick={() => setShowTrailer(true)}
                      className="px-6 py-3 border border-neutral-600 hover:border-white text-white rounded-lg transition-colors flex items-center gap-2"
                    >
                      <Play className="size-5" />
                      Xem Trailer
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-white text-2xl mb-4">Nội Dung Phim</h2>
              <p className="text-neutral-400 leading-relaxed">
                {movie.MoTa || 'Chưa có mô tả cho phim này.'}
              </p>
            </div>

            {/* Lịch chiếu */}
            <div>
              <h2 className="text-white text-2xl mb-4">Lịch Chiếu</h2>
              
              {/* Chọn ngày */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {dates.map((date) => {
                  const d = new Date(date);
                  const dayName = d.toLocaleDateString('vi-VN', { weekday: 'short' });
                  const dayNum = d.getDate();
                  const monthNum = d.getMonth() + 1;
                  return (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`flex-shrink-0 px-4 py-2 rounded-lg border transition-colors text-center min-w-[70px] ${
                        selectedDate === date
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-red-600'
                      }`}
                    >
                      <div className="text-xs">{dayName}</div>
                      <div className="text-lg font-bold">{dayNum}/{monthNum}</div>
                    </button>
                  );
                })}
              </div>

              {/* Danh sách suất chiếu */}
              {loading ? (
                <div className="text-neutral-400 text-center py-4">Đang tải...</div>
              ) : Object.keys(showtimesByBranch).length === 0 ? (
                <div className="text-neutral-400 text-center py-4 bg-neutral-800 rounded-lg">
                  Không có suất chiếu nào trong ngày này
                </div>
              ) : (
                <div className="space-y-4">
                  {Object.entries(showtimesByBranch).map(([branch, sts]) => (
                    <div key={branch} className="bg-neutral-800 rounded-lg p-4">
                      <h3 className="text-white mb-3">{branch}</h3>
                      <div className="flex flex-wrap gap-2">
                        {sts.map(st => (
                          <button
                            key={st.SuatChieuID}
                            onClick={handleBooking}
                            disabled={st.SoGheTrong === 0}
                            className={`px-4 py-2 rounded-lg border transition-colors ${
                              st.SoGheTrong === 0
                                ? 'bg-neutral-700 border-neutral-600 text-neutral-500 cursor-not-allowed'
                                : 'bg-neutral-700 border-neutral-600 text-white hover:border-red-600 hover:bg-red-600'
                            }`}
                          >
                            <div className="text-sm font-medium">
                              {new Date(st.ThoiGianChieu).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <div className="text-xs text-neutral-400">{st.TenPhong}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>


          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
              <h3 className="text-white text-lg mb-4">Thông Tin Phim</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-neutral-500">Đạo diễn:</span>
                  <p className="text-white">{movie.DaoDien || 'Đang cập nhật'}</p>
                </div>
                <div>
                  <span className="text-neutral-500">Thể loại:</span>
                  <p className="text-white">{movie.TenTheLoai}</p>
                </div>
                <div>
                  <span className="text-neutral-500">Thời lượng:</span>
                  <p className="text-white">{movie.ThoiLuongPhut || 120} phút</p>
                </div>
                <div>
                  <span className="text-neutral-500">Phân loại:</span>
                  <p className="text-white">{movie.PhanLoai || 'P'}</p>
                </div>
                <div>
                  <span className="text-neutral-500">Khởi chiếu:</span>
                  <p className="text-white">
                    {movie.NgayCongChieu 
                      ? new Date(movie.NgayCongChieu).toLocaleDateString('vi-VN')
                      : 'Đang cập nhật'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
              <button
                onClick={handleBooking}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Ticket className="size-5" />
                ĐẶT VÉ NGAY
              </button>
            </div>
          </div>
        </div>
      </div>

      {showBookingModal && (
        <BookingModal 
          movie={movie} 
          onClose={() => setShowBookingModal(false)}
          onSuccess={() => loadShowtimes()}
        />
      )}

      {showTrailer && movie.Trailer && (
        <TrailerModal 
          isOpen={showTrailer}
          trailerUrl={movie.Trailer} 
          movieTitle={movie.TenPhim}
          onClose={() => setShowTrailer(false)} 
        />
      )}
    </div>
  );
}
