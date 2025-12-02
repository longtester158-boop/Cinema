import { useState, useEffect } from 'react';
import { Calendar, DollarSign, TrendingUp, Download, Loader2 } from 'lucide-react';
import api from '../../services/api';

interface BranchRevenue {
  TenChiNhanh: string;
  SoDatVe: number;
  SoVe: number;
  DoanhThu: number;
}

interface TopMovie {
  TenPhim: string;
  SoVe: number;
  DoanhThu: number;
}

export function RevenueReport() {
  const [fromDate, setFromDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() - 1);
    return date.toISOString().split('T')[0];
  });
  const [toDate, setToDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [loading, setLoading] = useState(false);
  const [branchData, setBranchData] = useState<BranchRevenue[]>([]);
  const [topMovies, setTopMovies] = useState<TopMovie[]>([]);
  const [summary, setSummary] = useState({
    totalRevenue: 0,
    totalBookings: 0,
    totalTickets: 0
  });

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    setLoading(true);
    try {
      const res = await api.getRevenueReport(fromDate, toDate);
      if (res.success) {
        setBranchData(res.data.byBranch || []);
        setTopMovies(res.data.topMovies || []);
        setSummary({
          totalRevenue: res.data.totalRevenue || 0,
          totalBookings: res.data.totalBookings || 0,
          totalTickets: res.data.totalTickets || 0
        });
      }
    } catch (error) {
      console.error('Lỗi tải báo cáo:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    // Validate: fromDate phải <= toDate
    if (fromDate > toDate) {
      alert('Ngày bắt đầu phải nhỏ hơn hoặc bằng ngày kết thúc!');
      return;
    }
    loadReport();
  };

  // Khi thay đổi fromDate, đảm bảo không lớn hơn toDate
  const handleFromDateChange = (value: string) => {
    if (value > toDate) {
      alert('Ngày bắt đầu không được lớn hơn ngày kết thúc!');
      return;
    }
    setFromDate(value);
  };

  // Khi thay đổi toDate, đảm bảo không nhỏ hơn fromDate
  const handleToDateChange = (value: string) => {
    if (value < fromDate) {
      alert('Ngày kết thúc không được nhỏ hơn ngày bắt đầu!');
      return;
    }
    setToDate(value);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
  };

  const exportToExcel = () => {
    // Tạo nội dung CSV
    let csvContent = '\uFEFF'; // BOM for UTF-8
    
    // Header báo cáo
    csvContent += `BÁO CÁO DOANH THU\n`;
    csvContent += `Từ ngày: ${fromDate} - Đến ngày: ${toDate}\n\n`;
    
    // Tổng quan
    csvContent += `TỔNG QUAN\n`;
    csvContent += `Tổng doanh thu,${summary.totalRevenue}\n`;
    csvContent += `Số đặt vé,${summary.totalBookings}\n`;
    csvContent += `Số vé đã bán,${summary.totalTickets}\n\n`;
    
    // Doanh thu theo chi nhánh
    csvContent += `DOANH THU THEO CHI NHÁNH\n`;
    csvContent += `Chi Nhánh,Số Đặt Vé,Số Vé,Doanh Thu\n`;
    branchData.forEach(item => {
      csvContent += `${item.TenChiNhanh},${item.SoDatVe},${item.SoVe},${item.DoanhThu}\n`;
    });
    csvContent += `\n`;
    
    // Top phim
    csvContent += `TOP PHIM BÁN CHẠY\n`;
    csvContent += `Tên Phim,Số Vé,Doanh Thu\n`;
    topMovies.forEach(movie => {
      csvContent += `${movie.TenPhim},${movie.SoVe},${movie.DoanhThu}\n`;
    });

    // Tạo và download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `BaoCaoDoanhThu_${fromDate}_${toDate}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Date Filter */}
      <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
        <div className="flex flex-col md:flex-row items-end gap-4">
          <div className="flex-1 w-full">
            <label className="block text-neutral-300 mb-2">Từ Ngày</label>
            <input
              type="date"
              value={fromDate}
              max={toDate}
              onChange={(e) => handleFromDateChange(e.target.value)}
              className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div className="flex-1 w-full">
            <label className="block text-neutral-300 mb-2">Đến Ngày</label>
            <input
              type="date"
              value={toDate}
              min={fromDate}
              onChange={(e) => handleToDateChange(e.target.value)}
              className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <button 
            onClick={handleFilter}
            disabled={loading}
            className="w-full md:w-auto px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            Lọc
          </button>
          <button 
            onClick={exportToExcel}
            disabled={loading || branchData.length === 0}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2 border border-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            <Download className="size-4" />
            Xuất Excel
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-950 rounded-lg">
              <DollarSign className="size-6 text-green-500" />
            </div>
            <span className="text-green-500 text-sm flex items-center gap-1">
              <TrendingUp className="size-4" />
              +15%
            </span>
          </div>
          <p className="text-neutral-400 text-sm mb-1">Tổng Doanh Thu</p>
          <p className="text-white text-2xl">{formatCurrency(summary.totalRevenue)}</p>
        </div>

        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-950 rounded-lg">
              <Calendar className="size-6 text-red-500" />
            </div>
            <span className="text-green-500 text-sm flex items-center gap-1">
              <TrendingUp className="size-4" />
              +8%
            </span>
          </div>
          <p className="text-neutral-400 text-sm mb-1">Số Đặt Vé</p>
          <p className="text-white text-2xl">{summary.totalBookings}</p>
        </div>

        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-950 rounded-lg">
              <TrendingUp className="size-6 text-yellow-500" />
            </div>
            <span className="text-green-500 text-sm flex items-center gap-1">
              <TrendingUp className="size-4" />
              +12%
            </span>
          </div>
          <p className="text-neutral-400 text-sm mb-1">Số Vé Đã Bán</p>
          <p className="text-white text-2xl">{summary.totalTickets}</p>
        </div>
      </div>

      {/* Revenue by Branch */}
      <div className="bg-neutral-900 rounded-lg border border-neutral-800">
        <div className="px-6 py-4 border-b border-neutral-800">
          <h2 className="text-white text-lg">Doanh Thu Theo Chi Nhánh</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800">
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Chi Nhánh</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Số Đặt Vé</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Số Vé</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Doanh Thu</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-neutral-400">
                    <Loader2 className="size-6 animate-spin mx-auto mb-2" />
                    Đang tải...
                  </td>
                </tr>
              ) : branchData.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-neutral-400">
                    Không có dữ liệu trong khoảng thời gian này
                  </td>
                </tr>
              ) : (
                branchData.map((item) => (
                  <tr key={item.TenChiNhanh} className="border-b border-neutral-800 hover:bg-neutral-800/50">
                    <td className="px-6 py-4 text-white">{item.TenChiNhanh}</td>
                    <td className="px-6 py-4 text-neutral-400">{item.SoDatVe}</td>
                    <td className="px-6 py-4 text-neutral-400">{item.SoVe}</td>
                    <td className="px-6 py-4 text-green-500">{formatCurrency(item.DoanhThu)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Movies */}
      <div className="bg-neutral-900 rounded-lg border border-neutral-800">
        <div className="px-6 py-4 border-b border-neutral-800">
          <h2 className="text-white text-lg">Top Phim Bán Chạy</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800">
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Xếp Hạng</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Tên Phim</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Số Vé</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Doanh Thu</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-neutral-400">
                    <Loader2 className="size-6 animate-spin mx-auto mb-2" />
                    Đang tải...
                  </td>
                </tr>
              ) : topMovies.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-neutral-400">
                    Không có dữ liệu
                  </td>
                </tr>
              ) : (
                topMovies.map((movie, index) => (
                  <tr key={movie.TenPhim} className="border-b border-neutral-800 hover:bg-neutral-800/50">
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center justify-center size-8 rounded-full ${
                        index === 0 ? 'bg-yellow-600 text-white' :
                        index === 1 ? 'bg-neutral-600 text-white' :
                        index === 2 ? 'bg-orange-600 text-white' :
                        'bg-neutral-800 text-neutral-400'
                      }`}>
                        {index + 1}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-white">{movie.TenPhim}</td>
                    <td className="px-6 py-4 text-neutral-400">{movie.SoVe}</td>
                    <td className="px-6 py-4 text-green-500">{formatCurrency(movie.DoanhThu)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
