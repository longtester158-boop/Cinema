import { useState, useRef, useEffect } from 'react';
import { Film, LogIn, ChevronDown, LogOut, User, Play } from 'lucide-react';
import api from '../services/api';
import { MovieGrid } from './MovieGrid';
import { BookingModal } from './BookingModal';
import { LoginModal } from './LoginModal';
import { MovieDetail } from './MovieDetail';
import { TheatersPricing } from './TheatersPricing';
import { TrailerModal } from './TrailerModal';
import { LoginRequiredModal } from './LoginRequiredModal';
import { BookingManagement } from './BookingManagement';

type ViewType = 'home' | 'movieDetail' | 'theatersPricing' | 'bookingManagement';

export function CustomerBooking() {
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showLoginRequiredModal, setShowLoginRequiredModal] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; type: 'customer' | 'staff' } | null>(() => {
    // Khôi phục user từ localStorage khi load trang
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [activeNavItem, setActiveNavItem] = useState<string>('phim');
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  
  const showtimesRef = useRef<HTMLElement>(null);

  const handleLoginSuccess = (userData: { name: string; type: 'customer' | 'staff' }) => {
    setCurrentUser(userData);
    // Lưu vào localStorage
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    // Xóa khỏi localStorage
    localStorage.removeItem('currentUser');
    setShowUserMenu(false);
  };

  const handleMovieSelect = (movie: any) => {
    setSelectedMovie(movie);
    setCurrentView('movieDetail');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedMovie(null);
    setActiveNavItem('phim');
  };

  const scrollToShowtimes = () => {
    setCurrentView('home');
    setActiveNavItem('lichChieu');
    setTimeout(() => {
      showtimesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const navigateToTheatersPricing = () => {
    setCurrentView('theatersPricing');
    setActiveNavItem('rapGiaVe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBookingManagement = () => {
    setCurrentView('bookingManagement');
    setActiveNavItem('quanLyDatVe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [featuredMovie, setFeaturedMovie] = useState<any>({
    PhimID: 1,
    TenPhim: 'Đang tải...',
    MoTa: '',
    TenTheLoai: '',
    PhanLoai: 'P',
    ThoiLuongPhut: 0,
    Trailer: ''
  });

  // Load featured movie từ API
  useEffect(() => {
    const loadFeaturedMovie = async () => {
      try {
        const res = await api.getMovies();
        if (res.success && res.data && res.data.length > 0) {
          setFeaturedMovie(res.data[0]); // Lấy phim đầu tiên làm featured
        }
      } catch (err) {
        console.error('Error loading featured movie:', err);
      }
    };
    loadFeaturedMovie();
  }, []);

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Redesigned Header */}
      <header className="bg-[#121212] border-b border-neutral-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left: Logo */}
            <button 
              onClick={handleBackToHome}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Film className="size-8 text-red-600" />
              <span className="text-white text-2xl">Hoàng Long Cinema</span>
            </button>
            
            {/* Center: Menu Links */}
            <nav className="hidden md:flex items-center gap-10">
              <button
                onClick={() => {
                  setActiveNavItem('phim');
                  handleBackToHome();
                }}
                className={`text-white transition-all pb-1 ${
                  activeNavItem === 'phim' 
                    ? 'border-b-2 border-red-600' 
                    : 'hover:text-neutral-300'
                }`}
              >
                Phim
              </button>
              <button
                onClick={scrollToShowtimes}
                className={`text-white transition-all pb-1 ${
                  activeNavItem === 'lichChieu' 
                    ? 'border-b-2 border-red-600' 
                    : 'hover:text-neutral-300'
                }`}
              >
                Lịch Chiếu
              </button>
              <button
                onClick={navigateToTheatersPricing}
                className={`text-white transition-all pb-1 ${
                  activeNavItem === 'rapGiaVe' 
                    ? 'border-b-2 border-red-600' 
                    : 'hover:text-neutral-300'
                }`}
              >
                Rạp & Giá Vé
              </button>
              
              {/* Only show for staff */}
              {currentUser?.type === 'staff' && (
                <button
                  onClick={navigateToBookingManagement}
                  className={`text-white transition-all pb-1 ${
                    activeNavItem === 'quanLyDatVe' 
                      ? 'border-b-2 border-red-600' 
                      : 'hover:text-neutral-300'
                  }`}
                >
                  Quản Lý Đặt Vé
                </button>
              )}
            </nav>

            {/* Right: Login Button */}
            <div>
              {currentUser ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors border border-neutral-700"
                  >
                    <User className="size-4" />
                    <span>{currentUser.name}</span>
                    <ChevronDown className="size-4" />
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-neutral-800 border border-neutral-700 rounded-lg shadow-lg overflow-hidden">
                      <div className="px-4 py-3 border-b border-neutral-700">
                        <p className="text-white">{currentUser.name}</p>
                        <p className="text-neutral-400 text-sm">
                          {currentUser.type === 'customer' ? 'Khách hàng' : 'Nhân viên'}
                        </p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-3 text-red-400 hover:bg-neutral-700 transition-colors"
                      >
                        <LogOut className="size-4" />
                        <span>Đăng Xuất</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  <LogIn className="size-4" />
                  <span>Đăng Nhập</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Conditional View Rendering */}
      {currentView === 'home' ? (
        <>
          {/* Hero Section */}
          <section className="relative h-[500px] bg-gradient-to-b from-neutral-900 to-[#1a1a1a]">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{ 
                backgroundImage: featuredMovie.Poster 
                  ? `url(${featuredMovie.Poster})` 
                  : `url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200')`
              }}
            ></div>
            <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
              <div className="max-w-2xl">
                <h1 className="text-white text-5xl mb-4">{featuredMovie.TenPhim}</h1>
                <p className="text-neutral-300 mb-6">
                  {featuredMovie.MoTa}
                </p>
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-3 py-1 bg-yellow-600 text-white rounded">{featuredMovie.PhanLoai}</span>
                  <span className="text-neutral-400 flex items-center gap-2">
                    <Film className="size-4" />
                    {featuredMovie.ThoiLuongPhut} phút
                  </span>
                  <span className="text-neutral-400">{featuredMovie.TenTheLoai}</span>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => handleMovieSelect(featuredMovie)}
                    className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                  >
                    <Film className="size-5" />
                    ĐẶT VÉ NGAY
                  </button>
                  {featuredMovie.Trailer && (
                    <button 
                      onClick={() => setShowTrailerModal(true)}
                      className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 border border-white/30"
                    >
                      <Play className="size-5" />
                      XEM TRAILER
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Movie Grid */}
          <section ref={showtimesRef} className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-white text-3xl mb-8">PHIM ĐANG CHIẾU</h2>
            <MovieGrid onSelectMovie={handleMovieSelect} />
          </section>

          {/* Coming Soon Section */}
          <section className="max-w-7xl mx-auto px-4 py-12 border-t border-neutral-800">
            <h2 className="text-white text-3xl mb-8">PHIM SẮP KHỞI CHIẾU</h2>
            <MovieGrid onSelectMovie={handleMovieSelect} comingSoon />
          </section>
        </>
      ) : currentView === 'movieDetail' ? (
        <MovieDetail 
          movie={selectedMovie} 
          onBack={handleBackToHome}
          currentUser={currentUser}
          onShowLoginRequired={() => setShowLoginRequiredModal(true)}
        />
      ) : currentView === 'theatersPricing' ? (
        <TheatersPricing 
          currentUser={currentUser}
          onShowLoginRequired={() => setShowLoginRequiredModal(true)}
        />
      ) : currentView === 'bookingManagement' && currentUser?.type === 'staff' ? (
        <BookingManagement 
          currentUser={currentUser}
          onShowLoginRequired={() => setShowLoginRequiredModal(true)}
        />
      ) : (
        // Redirect to home if trying to access bookingManagement without staff access
        <>
          {currentView === 'bookingManagement' && (
            <>
              {(() => {
                setCurrentView('home');
                setActiveNavItem('phim');
                return null;
              })()}
            </>
          )}
        </>
      )}

      {/* Booking Modal - Triggered from seat selection in MovieDetail */}
      {selectedMovie && currentView === 'home' && (
        <BookingModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}

      {/* Login Modal */}
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Login Required Modal */}
      <LoginRequiredModal 
        isOpen={showLoginRequiredModal} 
        onClose={() => setShowLoginRequiredModal(false)}
        onLogin={() => setShowLoginModal(true)}
      />

      {/* Trailer Modal */}
      <TrailerModal 
        isOpen={showTrailerModal} 
        onClose={() => setShowTrailerModal(false)}
        trailerUrl={featuredMovie.Trailer || ''}
        movieTitle={featuredMovie.TenPhim}
      />
    </div>
  );
}