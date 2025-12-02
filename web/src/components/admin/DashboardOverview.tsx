import { useState, useEffect } from 'react';
import { DollarSign, Ticket, Calendar, TrendingUp, RefreshCw } from 'lucide-react';
import api from '../../services/api';

interface DashboardStats {
  doanhThuHomNay: number;
  soVeDaBan: number;
  soSuatChieu: number;
  tyLeLapDay: number;
}

interface RecentBooking {
  DatVeID: number;
  TenKhachHang: string;
  TenPhim: string;
  TongTien: number;
  TrangThai: string;
  ThoiGianDat: string;
}

export function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats>({
    doanhThuHomNay: 0,
    soVeDaBan: 0,
    soSuatChieu: 0,
    tyLeLapDay: 0
  });
  const [recentBookings, setRecentBookings] = useState<RecentBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load đặt vé gần đây
      const bookingsRes = await api.getBookings({});
      if (bookingsRes.success) {
        const bookings = bookingsRes.data || [];
        setRecentBookings(bookings.slice(0, 10)); // Lấy 10 đặt vé gần nhất
        
        // Tính thống kê từ dữ liệu
        const today = new Date().toDateString();
        const todayBookings = bookings.filter((b: any) => 
          new Date(b.ThoiGianDat).toDateString() === today && b.TrangThai === 'Đã thanh toán'
        );
        
        const doanhThuHomNay = todayBookings.reduce((sum: number, b: any) => sum + (b.TongTien || 0), 0);
        const soVeDaBan = bookings.filter((b: any) => b.TrangThai === 'Đã thanh toán').reduce((sum: number, b: any) => sum + (b.SoVe || 1), 0);
        
        setStats(prev => ({
          ...prev,
          doanhThuHomNay,
          soVeDaBan
        }));
      }

      // Load suất chiếu hôm nay
      const today = new Date().toISOString().split('T')[0];
      const showtimesRes = await api.getShowtimes({ date: today });
      if (showtimesRes.success) {
        const showtimes = showtimesRes.data || [];
        const totalSeats = showtimes.reduce((sum: number, s: any) => sum + 80, 0); // 80 ghế/phòng
        const emptySeats = showtimes.reduce((sum: number, s: any) => sum + (s.SoGheTrong || 0), 0);
        const bookedSeats = totalSeats - emptySeats;
        const tyLeLapDay = totalSeats > 0 ? Math.round((bookedSeats / totalSeats) * 100) : 0;
        
        setStats(prev => ({
          ...prev,
          soSuatChieu: showtimes.length,
          tyLeLapDay
        }));
      }
    } catch (error) {
      console.error('Lỗi tải dữ liệu dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
  };

  if (loading) {
    return <div className="text-white text-center py-8">Đang tải dữ liệu...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Refresh Button */}
      <div className="flex justify-end">
        <button
          onClick={loadDashboardData}
          className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors"
        >
          <RefreshCw className="size-4" />
          Làm mới
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-950 rounded-lg">
              <DollarSign className="size-6 text-red-500" />
            </div>
          </div>
          <p className="text-neutral-400 text-sm mb-1">Doanh Thu Hôm Nay</p>
          <p className="text-white text-2xl">{formatCurrency(stats.doanhThuHomNay)}</p>
        </div>

        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-950 rounded-lg">
              <Ticket className="size-6 text-green-500" />
            </div>
          </div>
          <p className="text-neutral-400 text-sm mb-1">Tổng Vé Đã Bán</p>
          <p className="text-white text-2xl">{stats.soVeDaBan}</p>
        </div>

        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-950 rounded-lg">
              <Calendar className="size-6 text-yellow-500" />
            </div>
            <span className="text-neutral-400 text-sm">Hôm nay</span>
          </div>
          <p className="text-neutral-400 text-sm mb-1">Số Suất Chiếu</p>
          <p className="text-white text-2xl">{stats.soSuatChieu}</p>
        </div>

        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-950 rounded-lg">
              <TrendingUp className="size-6 text-orange-500" />
            </div>
            <span className="text-neutral-400 text-sm">Hôm nay</span>
          </div>
          <p className="text-neutral-400 text-sm mb-1">Tỷ Lệ Lấp Đầy</p>
          <p className="text-white text-2xl">{stats.tyLeLapDay}%</p>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-neutral-900 rounded-lg border border-neutral-800">
        <div className="px-6 py-4 border-b border-neutral-800">
          <h2 className="text-white text-lg">Đặt Vé Gần Đây</h2>
        </div>
        {recentBookings.length === 0 ? (
          <div className="p-6 text-center text-neutral-400">Chưa có đặt vé nào</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-800">
                  <th className="px-6 py-3 text-left text-neutral-400 text-sm">Mã</th>
                  <th className="px-6 py-3 text-left text-neutral-400 text-sm">Khách Hàng</th>
                  <th className="px-6 py-3 text-left text-neutral-400 text-sm">Phim</th>
                  <th className="px-6 py-3 text-left text-neutral-400 text-sm">Tổng Tiền</th>
                  <th className="px-6 py-3 text-left text-neutral-400 text-sm">Trạng Thái</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking) => (
                  <tr key={booking.DatVeID} className="border-b border-neutral-800 hover:bg-neutral-800/50">
                    <td className="px-6 py-4 text-white">#{booking.DatVeID}</td>
                    <td className="px-6 py-4 text-white">{booking.TenKhachHang}</td>
                    <td className="px-6 py-4 text-neutral-400">{booking.TenPhim}</td>
                    <td className="px-6 py-4 text-white">{formatCurrency(booking.TongTien || 0)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs ${
                        booking.TrangThai === 'Đã thanh toán'
                          ? 'bg-green-950 text-green-400'
                          : booking.TrangThai === 'Chờ thanh toán'
                          ? 'bg-yellow-950 text-yellow-400'
                          : 'bg-red-950 text-red-400'
                      }`}>
                        {booking.TrangThai}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
