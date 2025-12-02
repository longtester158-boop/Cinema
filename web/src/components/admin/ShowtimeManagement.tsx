import { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, MapPin, Edit2, Trash2, X } from 'lucide-react';
import api from '../../services/api';

interface Showtime {
  SuatChieuID: number;
  PhimID: number;
  PhongChieuID: number;
  ThoiGianChieu: string;
  SoGheTrong: number;
  TenPhim: string;
  TenPhong: string;
  LoaiManHinh: string;
  TenChiNhanh: string;
  ChiNhanhID: number;
}

interface Movie {
  PhimID: number;
  TenPhim: string;
}

interface Branch {
  ChiNhanhID: number;
  TenChiNhanh: string;
}

interface Room {
  PhongChieuID: number;
  TenPhong: string;
  LoaiManHinh: string;
  SucChua: number;
  ChiNhanhID: number;
}

interface FormData {
  PhimID: number | '';
  ChiNhanhID: number | '';
  PhongChieuID: number | '';
  NgayChieu: string;
  GioChieu: string;
}

export function ShowtimeManagement() {
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [filteredRooms, setFilteredRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [editingShowtime, setEditingShowtime] = useState<Showtime | null>(null);
  const [formData, setFormData] = useState<FormData>({
    PhimID: '',
    ChiNhanhID: '',
    PhongChieuID: '',
    NgayChieu: '',
    GioChieu: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => {
    loadData();
  }, [selectedDate]);

  useEffect(() => {
    // Lọc phòng theo chi nhánh đã chọn
    if (formData.ChiNhanhID) {
      const filtered = rooms.filter(r => r.ChiNhanhID === formData.ChiNhanhID);
      setFilteredRooms(filtered);
      // Reset phòng nếu không thuộc chi nhánh mới
      if (formData.PhongChieuID && !filtered.find(r => r.PhongChieuID === formData.PhongChieuID)) {
        setFormData(prev => ({ ...prev, PhongChieuID: '' }));
      }
    } else {
      setFilteredRooms([]);
    }
  }, [formData.ChiNhanhID, rooms]);

  const loadData = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (selectedDate) params.date = selectedDate;
      
      const [showtimesRes, moviesRes, branchesRes, roomsRes] = await Promise.all([
        api.getShowtimes(params),
        api.getMovies(),
        api.getBranches(),
        api.getRooms()
      ]);
      
      if (showtimesRes.success) setShowtimes(showtimesRes.data || []);
      if (moviesRes.success) setMovies(moviesRes.data || []);
      if (branchesRes.success) setBranches(branchesRes.data || []);
      if (roomsRes.success) setRooms(roomsRes.data || []);
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
      setError('Không thể tải dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      PhimID: '',
      ChiNhanhID: '',
      PhongChieuID: '',
      NgayChieu: '',
      GioChieu: ''
    });
    setEditingShowtime(null);
    setError('');
  };

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (showtime: Showtime) => {
    const dateTime = new Date(showtime.ThoiGianChieu);
    const ngay = dateTime.toISOString().split('T')[0];
    const gio = dateTime.toTimeString().slice(0, 5);
    
    setFormData({
      PhimID: showtime.PhimID,
      ChiNhanhID: showtime.ChiNhanhID,
      PhongChieuID: showtime.PhongChieuID,
      NgayChieu: ngay,
      GioChieu: gio
    });
    setEditingShowtime(showtime);
    setShowForm(true);
  };

  const handleSubmit = async () => {
    // Validate
    if (!formData.PhimID || !formData.PhongChieuID || !formData.NgayChieu || !formData.GioChieu) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const thoiGianChieu = `${formData.NgayChieu}T${formData.GioChieu}:00`;
      const data = {
        PhimID: formData.PhimID,
        PhongChieuID: formData.PhongChieuID,
        ThoiGianChieu: thoiGianChieu
      };

      let result;
      if (editingShowtime) {
        result = await api.updateShowtime(editingShowtime.SuatChieuID, data);
      } else {
        result = await api.createShowtime(data);
      }

      if (result.success) {
        setShowForm(false);
        resetForm();
        loadData();
      } else {
        setError(result.message || 'Có lỗi xảy ra');
      }
    } catch (error: any) {
      setError(error.message || 'Có lỗi xảy ra');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (showtime: Showtime) => {
    if (!confirm(`Bạn có chắc muốn xóa suất chiếu "${showtime.TenPhim}" lúc ${new Date(showtime.ThoiGianChieu).toLocaleString('vi-VN')}?`)) {
      return;
    }

    try {
      const result = await api.deleteShowtime(showtime.SuatChieuID);
      if (result.success) {
        loadData();
      } else {
        alert(result.message || 'Không thể xóa suất chiếu');
      }
    } catch (error: any) {
      alert(error.message || 'Có lỗi xảy ra');
    }
  };

  if (loading) {
    return <div className="text-white text-center py-8">Đang tải...</div>;
  }


  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-500" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="pl-10 pr-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          {selectedDate && (
            <button
              onClick={() => setSelectedDate('')}
              className="text-neutral-400 hover:text-white text-sm"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
        <button
          onClick={openAddForm}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
        >
          <Plus className="size-5" />
          Thêm Suất Chiếu
        </button>
      </div>

      {/* Add/Edit Showtime Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-lg max-w-2xl w-full border border-neutral-800">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800">
              <h2 className="text-white text-xl">
                {editingShowtime ? 'Sửa Suất Chiếu' : 'Thêm Suất Chiếu Mới'}
              </h2>
              <button onClick={() => { setShowForm(false); resetForm(); }} className="text-neutral-400 hover:text-white">
                <X className="size-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {error && (
                <div className="p-3 bg-red-900/50 border border-red-700 rounded-lg text-red-300 text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-neutral-300 mb-2">Chọn Phim *</label>
                <select 
                  value={formData.PhimID}
                  onChange={(e) => setFormData({ ...formData, PhimID: e.target.value ? Number(e.target.value) : '' })}
                  className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="">Chọn phim</option>
                  {movies.map(movie => (
                    <option key={movie.PhimID} value={movie.PhimID}>{movie.TenPhim}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-300 mb-2">Chi Nhánh *</label>
                  <select 
                    value={formData.ChiNhanhID}
                    onChange={(e) => setFormData({ ...formData, ChiNhanhID: e.target.value ? Number(e.target.value) : '', PhongChieuID: '' })}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  >
                    <option value="">Chọn chi nhánh</option>
                    {branches.map(branch => (
                      <option key={branch.ChiNhanhID} value={branch.ChiNhanhID}>{branch.TenChiNhanh}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-neutral-300 mb-2">Phòng Chiếu *</label>
                  <select 
                    value={formData.PhongChieuID}
                    onChange={(e) => setFormData({ ...formData, PhongChieuID: e.target.value ? Number(e.target.value) : '' })}
                    disabled={!formData.ChiNhanhID}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 disabled:opacity-50"
                  >
                    <option value="">Chọn phòng</option>
                    {filteredRooms.map(room => (
                      <option key={room.PhongChieuID} value={room.PhongChieuID}>
                        {room.TenPhong} ({room.LoaiManHinh}) - {room.SucChua} ghế
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-300 mb-2">Ngày Chiếu *</label>
                  <input
                    type="date"
                    value={formData.NgayChieu}
                    onChange={(e) => setFormData({ ...formData, NgayChieu: e.target.value })}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                </div>
                <div>
                  <label className="block text-neutral-300 mb-2">Giờ Chiếu *</label>
                  <input
                    type="time"
                    value={formData.GioChieu}
                    onChange={(e) => setFormData({ ...formData, GioChieu: e.target.value })}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-800">
              <button
                onClick={() => { setShowForm(false); resetForm(); }}
                className="px-4 py-2 border border-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-800 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                {submitting ? 'Đang xử lý...' : (editingShowtime ? 'Cập Nhật' : 'Thêm Mới')}
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Showtimes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {showtimes.length === 0 ? (
          <div className="col-span-3 text-center text-neutral-400 py-8">
            Không có suất chiếu nào {selectedDate && `vào ngày ${new Date(selectedDate).toLocaleDateString('vi-VN')}`}
          </div>
        ) : (
          showtimes.map((showtime) => (
            <div key={showtime.SuatChieuID} className="bg-neutral-900 rounded-lg border border-neutral-800 p-4 hover:shadow-md hover:shadow-red-900/20 transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-medium">{showtime.TenPhim}</h3>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditForm(showtime)}
                    className="p-1.5 text-neutral-400 hover:text-blue-400 hover:bg-neutral-800 rounded transition-colors"
                    title="Sửa"
                  >
                    <Edit2 className="size-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(showtime)}
                    className="p-1.5 text-neutral-400 hover:text-red-400 hover:bg-neutral-800 rounded transition-colors"
                    title="Xóa"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-neutral-400">
                  <MapPin className="size-4" />
                  <span>{showtime.TenChiNhanh}</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-400">
                  <Calendar className="size-4" />
                  <span>{showtime.TenPhong} - {showtime.LoaiManHinh}</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-400">
                  <Clock className="size-4" />
                  <span>{new Date(showtime.ThoiGianChieu).toLocaleString('vi-VN')}</span>
                </div>
                <div className="pt-2 border-t border-neutral-800">
                  <span className={showtime.SoGheTrong > 0 ? "text-green-500" : "text-red-500"}>
                    Ghế trống: {showtime.SoGheTrong}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
