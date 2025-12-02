import { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Film } from 'lucide-react';
import { BookingModal } from './BookingModal';
import api from '../services/api';

interface TheatersPricingProps {
  currentUser: any;
  onShowLoginRequired: () => void;
}

interface Branch {
  ChiNhanhID: number;
  TenChiNhanh: string;
  DiaChi: string;
  DienThoai: string;
  Hotline?: string;
}

const pricing = [
  { type: 'Ghế Thường', weekday: '100,000 VNĐ', weekend: '120,000 VNĐ', color: 'bg-neutral-700' },
  { type: 'Ghế VIP', weekday: '130,000 VNĐ', weekend: '150,000 VNĐ', color: 'bg-yellow-600' },
  { type: 'Ghế Đôi', weekday: '200,000 VNĐ', weekend: '240,000 VNĐ', color: 'bg-pink-600' },
];

export function TheatersPricing({ currentUser, onShowLoginRequired }: TheatersPricingProps) {
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBranches();
  }, []);

  const loadBranches = async () => {
    try {
      const res = await api.getBranches();
      if (res.success) {
        setBranches(res.data || []);
      }
    } catch (error) {
      console.error('Lỗi tải chi nhánh:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!currentUser) {
      onShowLoginRequired();
    } else {
      // Lấy phim đầu tiên để mở booking
      try {
        const res = await api.getMovies();
        if (res.success && res.data && res.data.length > 0) {
          setSelectedMovie(res.data[0]);
        }
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Theaters Section */}
      <section className="mb-12">
        <h2 className="text-white text-3xl mb-8">HỆ THỐNG RẠP</h2>
        {loading ? (
          <div className="text-neutral-400 text-center py-8">Đang tải...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {branches.map((branch) => (
              <div
                key={branch.ChiNhanhID}
                className="bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800 hover:border-red-600 transition-all"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400"
                    alt={branch.TenChiNhanh}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-white text-xl mb-4">{branch.TenChiNhanh}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2 text-neutral-400">
                      <MapPin className="size-4 mt-1 flex-shrink-0" />
                      <span>{branch.DiaChi}</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-400">
                      <Phone className="size-4" />
                      <span>{branch.DienThoai}</span>
                    </div>
                    {branch.Hotline && (
                      <div className="flex items-center gap-2 text-neutral-400">
                        <Phone className="size-4" />
                        <span>Hotline: {branch.Hotline}</span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={handleBooking}
                    className="w-full mt-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    Xem Lịch Chiếu
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Pricing Section */}
      <section className="mb-12">
        <h2 className="text-white text-3xl mb-8">BẢNG GIÁ VÉ</h2>
        <div className="bg-neutral-900 rounded-lg border border-neutral-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-800 bg-neutral-800/50">
                  <th className="px-6 py-4 text-left text-neutral-400">Loại Ghế</th>
                  <th className="px-6 py-4 text-left text-neutral-400">Thứ 2 - Thứ 5</th>
                  <th className="px-6 py-4 text-left text-neutral-400">Thứ 6 - Chủ Nhật</th>
                  <th className="px-6 py-4 text-left text-neutral-400">Màu Ghế</th>
                </tr>
              </thead>
              <tbody>
                {pricing.map((item) => (
                  <tr key={item.type} className="border-b border-neutral-800 hover:bg-neutral-800/50">
                    <td className="px-6 py-4 text-white">{item.type}</td>
                    <td className="px-6 py-4 text-neutral-400">{item.weekday}</td>
                    <td className="px-6 py-4 text-neutral-400">{item.weekend}</td>
                    <td className="px-6 py-4">
                      <div className={`size-8 ${item.color} rounded`}></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-neutral-500 text-sm mt-4">
          * Giá vé có thể thay đổi vào các ngày lễ, Tết. Giảm 5% vào thứ 2, 3. Tăng 5% vào thứ 7, Chủ nhật.
        </p>
      </section>

      {/* Operating Hours */}
      <section>
        <h2 className="text-white text-3xl mb-8">GIỜ HOẠT ĐỘNG</h2>
        <div className="bg-neutral-900 rounded-lg border border-neutral-800 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="size-6 text-red-600" />
            <h3 className="text-white text-xl">Giờ Mở Cửa</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-neutral-400">
            <div>
              <p className="text-white mb-2">Thứ 2 - Thứ 5:</p>
              <p>09:00 - 23:00</p>
            </div>
            <div>
              <p className="text-white mb-2">Thứ 6 - Chủ Nhật:</p>
              <p>08:00 - 00:00</p>
            </div>
          </div>
        </div>
      </section>

      {selectedMovie && (
        <BookingModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}
