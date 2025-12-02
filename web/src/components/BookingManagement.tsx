import { useState, useEffect } from 'react';
import { Search, Eye, X, XCircle, RefreshCw } from 'lucide-react';
import api from '../services/api';

interface BookingManagementProps {
  currentUser: any;
  onShowLoginRequired: () => void;
}

interface Booking {
  DatVeID: number;
  ThoiGianDat: string;
  TongTien: number;
  TrangThai: string;
  TenKhachHang: string;
  DienThoai: string;
  Email: string;
  TenPhim: string;
  ThoiGianChieu: string;
  TenChiNhanh: string;
  TenPhong: string;
  PhuongThucThanhToan: string;
  SoVe: number;
}

interface BookingDetail extends Booking {
  seats: Array<{
    HangGhe: string;
    SoGhe: number;
    TenLoaiGhe: string;
    GiaTien: number;
  }>;
}

export function BookingManagement({ currentUser, onShowLoginRequired }: BookingManagementProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState<BookingDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  useEffect(() => {
    loadBookings();
  }, [statusFilter]);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      
      const res = await api.getBookings(params);
      if (res.success) {
        setBookings(res.data || []);
      }
    } catch (error) {
      console.error('Lỗi tải danh sách đặt vé:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadBookingDetail = async (id: number) => {
    try {
      setLoadingDetail(true);
      const res = await api.getBooking(id);
      if (res.success) {
        setSelectedBooking(res.data);
      }
    } catch (error) {
      console.error('Lỗi tải chi tiết đặt vé:', error);
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleCancelBooking = async (id: number) => {
    if (!confirm('Bạn có chắc muốn hủy đặt vé này?')) return;
    
    try {
      const res = await api.cancelBooking(id);
      if (res.success) {
        alert('Hủy đặt vé thành công!');
        loadBookings();
        setSelectedBooking(null);
      } else {
        alert(res.message || 'Không thể hủy đặt vé');
      }
    } catch (error: any) {
      alert(error.message || 'Có lỗi xảy ra');
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const searchLower = searchTerm.toLowerCase();
    return (
      booking.DatVeID.toString().includes(searchTerm) ||
      booking.TenKhachHang?.toLowerCase().includes(searchLower) ||
      booking.DienThoai?.includes(searchTerm) ||
      booking.TenPhim?.toLowerCase().includes(searchLower)
    );
  });


  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-white text-3xl">QUẢN LÝ ĐẶT VÉ</h2>
        <button
          onClick={loadBookings}
          className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors"
        >
          <RefreshCw className="size-4" />
          Làm mới
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-500" />
          <input
            type="text"
            placeholder="Tìm kiếm theo mã đặt vé, tên khách hàng, số điện thoại, tên phim..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="Đã thanh toán">Đã thanh toán</option>
          <option value="Chờ thanh toán">Chờ thanh toán</option>
          <option value="Đã hủy">Đã hủy</option>
        </select>
      </div>

      {/* Bookings Table */}
      <div className="bg-neutral-900 rounded-lg border border-neutral-800 overflow-hidden">
        {loading ? (
          <div className="text-neutral-400 text-center py-8">Đang tải...</div>
        ) : filteredBookings.length === 0 ? (
          <div className="text-neutral-400 text-center py-8">Không có đặt vé nào</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-800 bg-neutral-800/50">
                  <th className="px-4 py-3 text-left text-neutral-400 text-sm">Mã</th>
                  <th className="px-4 py-3 text-left text-neutral-400 text-sm">Khách Hàng</th>
                  <th className="px-4 py-3 text-left text-neutral-400 text-sm">SĐT</th>
                  <th className="px-4 py-3 text-left text-neutral-400 text-sm">Phim</th>
                  <th className="px-4 py-3 text-left text-neutral-400 text-sm">Suất Chiếu</th>
                  <th className="px-4 py-3 text-left text-neutral-400 text-sm">Số Vé</th>
                  <th className="px-4 py-3 text-left text-neutral-400 text-sm">Tổng Tiền</th>
                  <th className="px-4 py-3 text-left text-neutral-400 text-sm">Trạng Thái</th>
                  <th className="px-4 py-3 text-right text-neutral-400 text-sm">Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking.DatVeID} className="border-b border-neutral-800 hover:bg-neutral-800/50">
                    <td className="px-4 py-3 text-white">#{booking.DatVeID}</td>
                    <td className="px-4 py-3 text-white">{booking.TenKhachHang}</td>
                    <td className="px-4 py-3 text-neutral-400">{booking.DienThoai}</td>
                    <td className="px-4 py-3 text-neutral-400 max-w-[150px] truncate">{booking.TenPhim}</td>
                    <td className="px-4 py-3 text-neutral-400">
                      {new Date(booking.ThoiGianChieu).toLocaleString('vi-VN', {
                        day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
                      })}
                    </td>
                    <td className="px-4 py-3 text-neutral-400">{booking.SoVe}</td>
                    <td className="px-4 py-3 text-white">{booking.TongTien?.toLocaleString('vi-VN')} đ</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs ${
                        booking.TrangThai === 'Đã thanh toán'
                          ? 'bg-green-950 text-green-400'
                          : booking.TrangThai === 'Chờ thanh toán'
                          ? 'bg-yellow-950 text-yellow-400'
                          : 'bg-red-950 text-red-400'
                      }`}>
                        {booking.TrangThai}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => loadBookingDetail(booking.DatVeID)}
                          className="p-2 text-blue-400 hover:bg-neutral-800 rounded transition-colors"
                          title="Xem chi tiết"
                        >
                          <Eye className="size-4" />
                        </button>
                        {booking.TrangThai !== 'Đã hủy' && (
                          <button
                            onClick={() => handleCancelBooking(booking.DatVeID)}
                            className="p-2 text-red-400 hover:bg-neutral-800 rounded transition-colors"
                            title="Hủy đặt vé"
                          >
                            <XCircle className="size-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>


      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-lg max-w-2xl w-full border border-neutral-800 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between sticky top-0 bg-neutral-900">
              <h2 className="text-white text-xl">Chi Tiết Đặt Vé #{selectedBooking.DatVeID}</h2>
              <button
                onClick={() => setSelectedBooking(null)}
                className="p-2 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>
            
            {loadingDetail ? (
              <div className="p-6 text-neutral-400 text-center">Đang tải...</div>
            ) : (
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-neutral-500 text-sm mb-1">Khách Hàng</p>
                    <p className="text-white">{selectedBooking.TenKhachHang}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 text-sm mb-1">Số Điện Thoại</p>
                    <p className="text-white">{selectedBooking.DienThoai}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 text-sm mb-1">Email</p>
                    <p className="text-white">{selectedBooking.Email || '-'}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 text-sm mb-1">Thời Gian Đặt</p>
                    <p className="text-white">{new Date(selectedBooking.ThoiGianDat).toLocaleString('vi-VN')}</p>
                  </div>
                </div>

                <div className="border-t border-neutral-800 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-neutral-500 text-sm mb-1">Phim</p>
                      <p className="text-white">{selectedBooking.TenPhim}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-sm mb-1">Suất Chiếu</p>
                      <p className="text-white">{new Date(selectedBooking.ThoiGianChieu).toLocaleString('vi-VN')}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-sm mb-1">Chi Nhánh</p>
                      <p className="text-white">{selectedBooking.TenChiNhanh}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-sm mb-1">Phòng Chiếu</p>
                      <p className="text-white">{selectedBooking.TenPhong}</p>
                    </div>
                  </div>
                </div>

                {/* Danh sách ghế */}
                <div className="border-t border-neutral-800 pt-4">
                  <p className="text-neutral-500 text-sm mb-2">Ghế Đã Đặt</p>
                  <div className="bg-neutral-800 rounded-lg p-3">
                    {selectedBooking.seats?.map((seat, idx) => (
                      <div key={idx} className="flex justify-between py-1 text-sm">
                        <span className="text-white">{seat.HangGhe}{seat.SoGhe} ({seat.TenLoaiGhe})</span>
                        <span className="text-neutral-400">{seat.GiaTien?.toLocaleString('vi-VN')} đ</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-neutral-800 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-neutral-500 text-sm mb-1">Phương Thức Thanh Toán</p>
                      <p className="text-white">{selectedBooking.PhuongThucThanhToan || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-sm mb-1">Tổng Tiền</p>
                      <p className="text-red-500 text-lg font-bold">{selectedBooking.TongTien?.toLocaleString('vi-VN')} VNĐ</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-neutral-500 text-sm mb-1">Trạng Thái</p>
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs ${
                        selectedBooking.TrangThai === 'Đã thanh toán'
                          ? 'bg-green-950 text-green-400'
                          : selectedBooking.TrangThai === 'Chờ thanh toán'
                          ? 'bg-yellow-950 text-yellow-400'
                          : 'bg-red-950 text-red-400'
                      }`}>
                        {selectedBooking.TrangThai}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="px-6 py-4 border-t border-neutral-800 flex justify-end gap-3 sticky bottom-0 bg-neutral-900">
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-4 py-2 border border-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-800 transition-colors"
              >
                Đóng
              </button>
              {selectedBooking.TrangThai !== 'Đã hủy' && (
                <button
                  onClick={() => handleCancelBooking(selectedBooking.DatVeID)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  Hủy Đặt Vé
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
