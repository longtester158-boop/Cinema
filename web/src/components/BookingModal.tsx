import { useState, useEffect } from 'react';
import { X, Calendar, MapPin, Clock } from 'lucide-react';
import api from '../services/api';

interface BookingModalProps {
  movie: any;
  onClose: () => void;
  onSuccess?: () => void;
}

interface Showtime {
  SuatChieuID: number;
  ThoiGianChieu: string;
  TenChiNhanh: string;
  TenPhong: string;
  LoaiManHinh: string;
  SoGheTrong: number;
  ChiNhanhID: number;
}

interface Seat {
  GheID: number;
  HangGhe: string;
  SoGhe: number;
  TenLoaiGhe: string;
  GiaTienPhuTro: number;
  DaDat: number;
}

interface Branch {
  ChiNhanhID: number;
  TenChiNhanh: string;
}

export function BookingModal({ movie, onClose, onSuccess }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Step 1: Chọn suất chiếu
  const [branches, setBranches] = useState<Branch[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<number | ''>('');
  const [selectedDate, setSelectedDate] = useState('');
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null);
  
  // Step 2: Chọn ghế
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  
  // Step 3: Thông tin khách hàng
  const [customerInfo, setCustomerInfo] = useState({
    TenKhachHang: '',
    Email: '',
    DienThoai: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('Tiền mặt');
  
  const GIA_CO_BAN = 100000;

  // Load chi nhánh khi mở modal
  useEffect(() => {
    loadBranches();
  }, []);


  // Load suất chiếu khi chọn chi nhánh hoặc ngày
  useEffect(() => {
    if (selectedDate) {
      loadShowtimes();
    }
  }, [selectedDate, selectedBranch]);

  // Tự động load suất chiếu không theo ngày để kiểm tra
  useEffect(() => {
    loadAllShowtimes();
  }, []);

  const loadAllShowtimes = async () => {
    try {
      const movieId = movie.PhimID || movie.id;
      const res = await api.getShowtimes({ movieId });
      console.log('All showtimes for movie:', res);
    } catch (err) {
      console.error('Error loading all showtimes:', err);
    }
  };

  const loadBranches = async () => {
    try {
      const res = await api.getBranches();
      if (res.success) setBranches(res.data || []);
    } catch (err) {
      console.error('Lỗi tải chi nhánh:', err);
    }
  };

  const loadShowtimes = async () => {
    try {
      setLoading(true);
      // Hỗ trợ cả PhimID và id
      const movieId = movie.PhimID || movie.id;
      const params: any = { movieId, date: selectedDate };
      if (selectedBranch) params.branchId = selectedBranch;
      
      console.log('Loading showtimes with params:', params);
      const res = await api.getShowtimes(params);
      console.log('Showtimes response:', res);
      
      if (res.success) {
        setShowtimes(res.data || []);
      }
    } catch (err) {
      console.error('Lỗi tải suất chiếu:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadSeats = async (showtimeId: number) => {
    try {
      setLoading(true);
      const res = await api.getSeats(showtimeId);
      if (res.success) {
        setSeats(res.data || []);
      }
    } catch (err) {
      console.error('Lỗi tải ghế:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectShowtime = (showtime: Showtime) => {
    setSelectedShowtime(showtime);
    setSelectedSeats([]);
    loadSeats(showtime.SuatChieuID);
    setStep(2);
  };

  const handleSeatClick = (seat: Seat) => {
    if (seat.DaDat) return;
    
    setSelectedSeats(prev => {
      const exists = prev.find(s => s.GheID === seat.GheID);
      if (exists) {
        return prev.filter(s => s.GheID !== seat.GheID);
      } else {
        return [...prev, seat];
      }
    });
  };

  const calculatePrice = (seat: Seat) => {
    if (!selectedShowtime) return GIA_CO_BAN;
    const tongGiaTam = GIA_CO_BAN + seat.GiaTienPhuTro;
    const thu = new Date(selectedShowtime.ThoiGianChieu).getDay();
    
    if (thu === 1 || thu === 2) { // Thứ 2, 3
      return Math.round(tongGiaTam * 0.95);
    } else if (thu === 6 || thu === 0) { // Thứ 7, CN
      return Math.round(tongGiaTam * 1.05);
    }
    return tongGiaTam;
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + calculatePrice(seat), 0);

  const handleSubmit = async () => {
    if (!customerInfo.TenKhachHang || !customerInfo.DienThoai) {
      setError('Vui lòng nhập họ tên và số điện thoại');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.createBooking({
        KhachHang: customerInfo,
        SuatChieuID: selectedShowtime?.SuatChieuID,
        DanhSachGhe: selectedSeats.map(s => ({ GheID: s.GheID })),
        GiaCoban: GIA_CO_BAN,
        PhuongThucThanhToan: paymentMethod
      });

      if (res.success) {
        alert(`Đặt vé thành công!\nMã đặt vé: ${res.data.DatVeID}\nTổng tiền: ${res.data.TongTien?.toLocaleString('vi-VN')} VNĐ`);
        onSuccess?.();
        onClose();
      } else {
        setError(res.message || 'Có lỗi xảy ra');
      }
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  // Tạo danh sách ngày (7 ngày tới)
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  // Nhóm ghế theo hàng
  const seatsByRow = seats.reduce((acc, seat) => {
    if (!acc[seat.HangGhe]) acc[seat.HangGhe] = [];
    acc[seat.HangGhe].push(seat);
    return acc;
  }, {} as Record<string, Seat[]>);


  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-neutral-800">
        {/* Header */}
        <div className="sticky top-0 bg-neutral-900 px-6 py-4 border-b border-neutral-800 flex items-center justify-between z-10">
          <h2 className="text-white text-xl">Đặt Vé - {movie.TenPhim || movie.title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-white">
            <X className="size-5" />
          </button>
        </div>

        {/* Steps Indicator */}
        <div className="px-6 py-4 border-b border-neutral-800">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`flex items-center justify-center size-8 rounded-full ${step >= s ? 'bg-red-600 text-white' : 'bg-neutral-800 text-neutral-500'}`}>
                  {s}
                </div>
                {s < 3 && <div className={`flex-1 h-1 mx-2 ${step > s ? 'bg-red-600' : 'bg-neutral-800'}`} />}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className={step >= 1 ? 'text-white' : 'text-neutral-500'}>Chọn suất</span>
            <span className={step >= 2 ? 'text-white' : 'text-neutral-500'}>Chọn ghế</span>
            <span className={step >= 3 ? 'text-white' : 'text-neutral-500'}>Thanh toán</span>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-6 mt-4 p-3 bg-red-900/50 border border-red-700 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              {/* Chọn chi nhánh */}
              <div>
                <label className="block text-white mb-3">Chi Nhánh (tùy chọn)</label>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value ? Number(e.target.value) : '')}
                  className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="">Tất cả chi nhánh</option>
                  {branches.map(b => (
                    <option key={b.ChiNhanhID} value={b.ChiNhanhID}>{b.TenChiNhanh}</option>
                  ))}
                </select>
              </div>

              {/* Chọn ngày */}
              <div>
                <label className="block text-white mb-3">Chọn Ngày</label>
                <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
                  {dates.map((date) => {
                    const d = new Date(date);
                    const dayName = d.toLocaleDateString('vi-VN', { weekday: 'short' });
                    const dayNum = d.getDate();
                    return (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`p-3 rounded-lg border transition-colors text-center ${
                          selectedDate === date
                            ? 'bg-red-600 border-red-600 text-white'
                            : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-red-600'
                        }`}
                      >
                        <div className="text-xs">{dayName}</div>
                        <div className="text-lg font-bold">{dayNum}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Danh sách suất chiếu */}
              {selectedDate && (
                <div>
                  <label className="block text-white mb-3">Chọn Suất Chiếu</label>
                  {loading ? (
                    <div className="text-neutral-400 text-center py-4">Đang tải...</div>
                  ) : showtimes.length === 0 ? (
                    <div className="text-center py-4">
                      <p className="text-neutral-400 mb-3">Không có suất chiếu nào trong ngày này</p>
                      <button
                        onClick={() => {
                          // Load tất cả suất chiếu không theo ngày
                          setLoading(true);
                          const movieId = movie.PhimID || movie.id;
                          api.getShowtimes({ movieId }).then(res => {
                            if (res.success) setShowtimes(res.data || []);
                            setLoading(false);
                          });
                        }}
                        className="text-red-500 hover:text-red-400 underline text-sm"
                      >
                        Xem tất cả suất chiếu có sẵn
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {/* Nhóm theo chi nhánh */}
                      {Object.entries(
                        showtimes.reduce((acc, st) => {
                          const key = st.TenChiNhanh;
                          if (!acc[key]) acc[key] = [];
                          acc[key].push(st);
                          return acc;
                        }, {} as Record<string, Showtime[]>)
                      ).map(([branch, sts]) => (
                        <div key={branch} className="bg-neutral-800 rounded-lg p-4">
                          <div className="flex items-center gap-2 text-white mb-3">
                            <MapPin className="size-4" />
                            <span>{branch}</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {sts.map(st => (
                              <button
                                key={st.SuatChieuID}
                                onClick={() => handleSelectShowtime(st)}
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
                                <div className="text-xs text-neutral-400">{st.TenPhong} - {st.LoaiManHinh}</div>
                                <div className="text-xs text-green-400">{st.SoGheTrong} ghế trống</div>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}


          {step === 2 && (
            <div className="space-y-6">
              {/* Thông tin suất chiếu đã chọn */}
              {selectedShowtime && (
                <div className="bg-neutral-800 rounded-lg p-4 flex items-center gap-4">
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Calendar className="size-4" />
                    <span>{new Date(selectedShowtime.ThoiGianChieu).toLocaleDateString('vi-VN')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Clock className="size-4" />
                    <span>{new Date(selectedShowtime.ThoiGianChieu).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400">
                    <MapPin className="size-4" />
                    <span>{selectedShowtime.TenChiNhanh} - {selectedShowtime.TenPhong}</span>
                  </div>
                </div>
              )}

              {/* Màn hình */}
              <div className="text-center mb-6">
                <div className="inline-block px-16 py-2 bg-neutral-700 rounded-t-full text-neutral-400 text-sm">
                  MÀN HÌNH
                </div>
              </div>

              {/* Sơ đồ ghế */}
              {loading ? (
                <div className="text-neutral-400 text-center py-8">Đang tải sơ đồ ghế...</div>
              ) : (
                <div className="space-y-2 overflow-x-auto">
                  {Object.entries(seatsByRow).sort().map(([row, rowSeats]) => (
                    <div key={row} className="flex items-center gap-2">
                      <span className="text-neutral-400 w-8 text-center">{row}</span>
                      <div className="flex gap-1 flex-1 justify-center">
                        {rowSeats.sort((a, b) => a.SoGhe - b.SoGhe).map((seat) => {
                          const isSelected = selectedSeats.some(s => s.GheID === seat.GheID);
                          const isBooked = seat.DaDat === 1;
                          const isVIP = seat.TenLoaiGhe === 'VIP';
                          
                          return (
                            <button
                              key={seat.GheID}
                              onClick={() => handleSeatClick(seat)}
                              disabled={isBooked}
                              title={`${seat.HangGhe}${seat.SoGhe} - ${seat.TenLoaiGhe} - ${calculatePrice(seat).toLocaleString('vi-VN')}đ`}
                              className={`size-8 rounded text-xs transition-colors ${
                                isBooked
                                  ? 'bg-neutral-600 text-neutral-500 cursor-not-allowed'
                                  : isSelected
                                  ? 'bg-red-600 text-white'
                                  : isVIP
                                  ? 'bg-yellow-600 text-white hover:bg-yellow-500'
                                  : 'bg-neutral-700 text-neutral-400 hover:bg-neutral-600'
                              }`}
                            >
                              {seat.SoGhe}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Chú thích */}
              <div className="flex items-center justify-center gap-6 pt-4 border-t border-neutral-800">
                <div className="flex items-center gap-2">
                  <div className="size-6 bg-neutral-700 rounded" />
                  <span className="text-neutral-400 text-sm">Thường</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-6 bg-yellow-600 rounded" />
                  <span className="text-neutral-400 text-sm">VIP</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-6 bg-red-600 rounded" />
                  <span className="text-neutral-400 text-sm">Đã chọn</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-6 bg-neutral-600 rounded" />
                  <span className="text-neutral-400 text-sm">Đã đặt</span>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              {/* Thông tin đặt vé */}
              <div className="bg-neutral-800 rounded-lg p-4 space-y-3">
                <h3 className="text-white mb-3">Thông Tin Đặt Vé</h3>
                <div className="flex items-center gap-2 text-neutral-400">
                  <Calendar className="size-4" />
                  <span>
                    {selectedShowtime && new Date(selectedShowtime.ThoiGianChieu).toLocaleString('vi-VN')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-neutral-400">
                  <MapPin className="size-4" />
                  <span>{selectedShowtime?.TenChiNhanh} - {selectedShowtime?.TenPhong}</span>
                </div>
                <div className="text-neutral-400">
                  Ghế: {selectedSeats.map(s => `${s.HangGhe}${s.SoGhe}`).join(', ')}
                </div>
                <div className="pt-3 border-t border-neutral-700">
                  {selectedSeats.map(seat => (
                    <div key={seat.GheID} className="flex justify-between text-sm text-neutral-400">
                      <span>{seat.HangGhe}{seat.SoGhe} ({seat.TenLoaiGhe})</span>
                      <span>{calculatePrice(seat).toLocaleString('vi-VN')} VNĐ</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-white mt-2 pt-2 border-t border-neutral-700">
                    <span>Tổng tiền:</span>
                    <span className="text-red-500 text-lg">{totalPrice.toLocaleString('vi-VN')} VNĐ</span>
                  </div>
                </div>
              </div>

              {/* Form thông tin khách hàng */}
              <div className="space-y-4">
                <div>
                  <label className="block text-neutral-300 mb-2">Họ và Tên *</label>
                  <input
                    type="text"
                    value={customerInfo.TenKhachHang}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, TenKhachHang: e.target.value })}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    placeholder="Nhập họ và tên"
                  />
                </div>
                <div>
                  <label className="block text-neutral-300 mb-2">Số Điện Thoại *</label>
                  <input
                    type="tel"
                    value={customerInfo.DienThoai}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, DienThoai: e.target.value })}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    placeholder="0912345678"
                  />
                </div>
                <div>
                  <label className="block text-neutral-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={customerInfo.Email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, Email: e.target.value })}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-neutral-300 mb-2">Phương Thức Thanh Toán</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  >
                    <option value="Tiền mặt">Tiền mặt</option>
                    <option value="Thẻ tín dụng">Thẻ tín dụng</option>
                    <option value="Chuyển khoản">Chuyển khoản</option>
                    <option value="Ví điện tử">Ví điện tử</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>


        {/* Footer */}
        <div className="sticky bottom-0 bg-neutral-900 px-6 py-4 border-t border-neutral-800 flex items-center justify-between">
          <div>
            {step === 2 && (
              <p className="text-neutral-400">
                Đã chọn: <span className="text-white">{selectedSeats.length} ghế</span>
                {selectedSeats.length > 0 && (
                  <span className="text-red-500 ml-2">({totalPrice.toLocaleString('vi-VN')} VNĐ)</span>
                )}
              </p>
            )}
            {step === 3 && (
              <p className="text-white">
                Tổng: <span className="text-red-500">{totalPrice.toLocaleString('vi-VN')} VNĐ</span>
              </p>
            )}
          </div>
          <div className="flex gap-3">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-800 transition-colors"
              >
                Quay Lại
              </button>
            )}
            {step === 2 && (
              <button
                onClick={() => setStep(3)}
                disabled={selectedSeats.length === 0}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Tiếp Tục
              </button>
            )}
            {step === 3 && (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                {loading ? 'Đang xử lý...' : 'Xác Nhận Đặt Vé'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
