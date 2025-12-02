import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import api from '../../services/api';

export function MovieManagement() {
  const [movies, setMovies] = useState<any[]>([]);
  const [genres, setGenres] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingMovie, setEditingMovie] = useState<any>(null);
  const [formData, setFormData] = useState({
    TenPhim: '',
    DaoDien: '',
    TheLoaiID: '',
    ThoiLuongPhut: '',
    NgayCongChieu: '',
    MoTa: '',
    Poster: '',
    PhanLoai: 'P'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [moviesRes, genresRes] = await Promise.all([
        api.getMovies(),
        api.getGenres()
      ]);
      if (moviesRes.success) setMovies(moviesRes.data || []);
      if (genresRes.success) setGenres(genresRes.data || []);
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        ThoiLuongPhut: parseInt(formData.ThoiLuongPhut),
        TheLoaiID: parseInt(formData.TheLoaiID)
      };

      if (editingMovie) {
        const response = await api.updateMovie(editingMovie.PhimID, data);
        if (response.success) {
          alert('Cập nhật phim thành công!');
          setShowForm(false);
          loadData();
        } else {
          alert(response.message || 'Lỗi cập nhật');
        }
      } else {
        const response = await api.createMovie(data);
        if (response.success) {
          alert('Thêm phim thành công!');
          setShowForm(false);
          loadData();
        } else {
          alert(response.message || 'Lỗi thêm mới');
        }
      }
    } catch (error: any) {
      alert('Lỗi: ' + error.message);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Bạn có chắc muốn xóa phim này?')) return;
    try {
      const response = await api.deleteMovie(id);
      if (response.success) {
        alert('Xóa phim thành công!');
        loadData();
      } else {
        alert(response.message || 'Lỗi xóa');
      }
    } catch (error: any) {
      alert('Lỗi: ' + error.message);
    }
  };

  const handleEdit = (movie: any) => {
    setEditingMovie(movie);
    setFormData({
      TenPhim: movie.TenPhim,
      DaoDien: movie.DaoDien,
      TheLoaiID: movie.TheLoaiID,
      ThoiLuongPhut: movie.ThoiLuongPhut,
      NgayCongChieu: movie.NgayCongChieu?.split('T')[0] || '',
      MoTa: movie.MoTa || '',
      Poster: movie.Poster || '',
      PhanLoai: movie.PhanLoai
    });
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingMovie(null);
    setFormData({
      TenPhim: '',
      DaoDien: '',
      TheLoaiID: '',
      ThoiLuongPhut: '',
      NgayCongChieu: '',
      MoTa: '',
      Poster: '',
      PhanLoai: 'P'
    });
    setShowForm(true);
  };

  const filteredMovies = movies.filter(movie =>
    movie.TenPhim?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.DaoDien?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="text-white text-center py-8">Đang tải...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-500" />
          <input
            type="text"
            placeholder="Tìm kiếm phim..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
          />
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
        >
          <Plus className="size-5" />
          Thêm Phim Mới
        </button>
      </div>

      {/* Movie Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-neutral-800">
            <form onSubmit={handleSubmit}>
              <div className="px-6 py-4 border-b border-neutral-800">
                <h2 className="text-white text-xl">
                  {editingMovie ? 'Cập Nhật Phim' : 'Thêm Phim Mới'}
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-neutral-300 mb-2">Tên Phim</label>
                  <input
                    type="text"
                    value={formData.TenPhim}
                    onChange={(e) => setFormData({...formData, TenPhim: e.target.value})}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
                    placeholder="Nhập tên phim"
                    required
                  />
                </div>
                <div>
                  <label className="block text-neutral-300 mb-2">Đạo Diễn</label>
                  <input
                    type="text"
                    value={formData.DaoDien}
                    onChange={(e) => setFormData({...formData, DaoDien: e.target.value})}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
                    placeholder="Nhập tên đạo diễn"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-300 mb-2">Thể Loại</label>
                    <select 
                      value={formData.TheLoaiID}
                      onChange={(e) => setFormData({...formData, TheLoaiID: e.target.value})}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      required
                    >
                      <option value="">Chọn thể loại</option>
                      {genres.map(genre => (
                        <option key={genre.TheLoaiID} value={genre.TheLoaiID}>{genre.TenTheLoai}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-neutral-300 mb-2">Thời Lượng (phút)</label>
                    <input
                      type="number"
                      value={formData.ThoiLuongPhut}
                      onChange={(e) => setFormData({...formData, ThoiLuongPhut: e.target.value})}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
                      placeholder="120"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-neutral-300 mb-2">Phân Loại</label>
                  <div className="flex gap-4">
                    {['P', 'R13', 'R16', 'R18'].map(rating => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          name="rating" 
                          value={rating}
                          checked={formData.PhanLoai === rating}
                          onChange={(e) => setFormData({...formData, PhanLoai: e.target.value})}
                          className="text-red-600" 
                        />
                        <span className="text-neutral-300">{rating}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-neutral-300 mb-2">Ngày Công Chiếu</label>
                  <input
                    type="date"
                    value={formData.NgayCongChieu}
                    onChange={(e) => setFormData({...formData, NgayCongChieu: e.target.value})}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-800 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  {editingMovie ? 'Cập Nhật' : 'Thêm Mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Movies Table */}
      <div className="bg-neutral-900 rounded-lg border border-neutral-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-800/50">
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Tên Phim</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Đạo Diễn</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Thể Loại</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Thời Lượng</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Phân Loại</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Ngày Công Chiếu</th>
                <th className="px-6 py-3 text-right text-neutral-400 text-sm">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredMovies.map((movie) => (
                <tr key={movie.PhimID} className="border-b border-neutral-800 hover:bg-neutral-800/50">
                  <td className="px-6 py-4 text-white">{movie.TenPhim}</td>
                  <td className="px-6 py-4 text-neutral-400">{movie.DaoDien}</td>
                  <td className="px-6 py-4 text-neutral-400">{movie.TenTheLoai}</td>
                  <td className="px-6 py-4 text-neutral-400">{movie.ThoiLuongPhut} phút</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded text-xs ${
                      movie.PhanLoai === 'P' ? 'bg-green-950 text-green-400' :
                      movie.PhanLoai === 'R13' ? 'bg-yellow-950 text-yellow-400' :
                      movie.PhanLoai === 'R16' ? 'bg-orange-950 text-orange-400' :
                      'bg-red-950 text-red-400'
                    }`}>
                      {movie.PhanLoai}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-400">
                    {movie.NgayCongChieu ? new Date(movie.NgayCongChieu).toLocaleDateString('vi-VN') : ''}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(movie)}
                        className="p-2 text-red-500 hover:bg-neutral-800 rounded transition-colors"
                      >
                        <Edit2 className="size-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(movie.PhimID)}
                        className="p-2 text-red-600 hover:bg-red-950 rounded transition-colors"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}