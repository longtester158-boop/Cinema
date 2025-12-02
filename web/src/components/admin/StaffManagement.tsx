import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Key } from 'lucide-react';
import api from '../../services/api';

export function StaffManagement() {
  const [staff, setStaff] = useState<any[]>([]);
  const [branches, setBranches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStaff, setEditingStaff] = useState<any>(null);
  const [formData, setFormData] = useState({
    TenNhanVien: '',
    ChucVu: '',
    ChiNhanhID: '',
    UserName: '',
    PasswordHash: '',
    DienThoai: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [staffRes, branchesRes] = await Promise.all([
        api.getStaff(),
        api.getBranches()
      ]);
      if (staffRes.success) setStaff(staffRes.data || []);
      if (branchesRes.success) setBranches(branchesRes.data || []);
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingStaff) {
        const response = await api.updateStaff(editingStaff.NhanVienID, formData);
        if (response.success) {
          alert('Cập nhật nhân viên thành công!');
          setShowForm(false);
          loadData();
        } else {
          alert(response.message || 'Lỗi cập nhật');
        }
      } else {
        const response = await api.createStaff(formData);
        if (response.success) {
          alert('Thêm nhân viên thành công!');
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
    if (!confirm('Bạn có chắc muốn xóa nhân viên này?')) return;
    try {
      const response = await api.deleteStaff(id);
      if (response.success) {
        alert('Xóa nhân viên thành công!');
        loadData();
      } else {
        alert(response.message || 'Lỗi xóa');
      }
    } catch (error: any) {
      alert('Lỗi: ' + error.message);
    }
  };

  const handleEdit = (s: any) => {
    setEditingStaff(s);
    setFormData({
      TenNhanVien: s.TenNhanVien,
      ChucVu: s.ChucVu,
      ChiNhanhID: s.ChiNhanhID,
      UserName: s.UserName,
      PasswordHash: '',
      DienThoai: s.DienThoai
    });
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingStaff(null);
    setFormData({
      TenNhanVien: '',
      ChucVu: '',
      ChiNhanhID: '',
      UserName: '',
      PasswordHash: '',
      DienThoai: ''
    });
    setShowForm(true);
  };

  const filteredStaff = staff.filter(s =>
    s.TenNhanVien?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.UserName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.DienThoai?.includes(searchTerm)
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
            placeholder="Tìm kiếm nhân viên..."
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
          Thêm Nhân Viên
        </button>
      </div>

      {/* Staff Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 rounded-lg max-w-2xl w-full border border-neutral-800">
            <form onSubmit={handleSubmit}>
              <div className="px-6 py-4 border-b border-neutral-800">
                <h2 className="text-white text-xl">
                  {editingStaff ? 'Cập Nhật Nhân Viên' : 'Thêm Nhân Viên Mới'}
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-neutral-300 mb-2">Họ và Tên</label>
                  <input
                    type="text"
                    value={formData.TenNhanVien}
                    onChange={(e) => setFormData({...formData, TenNhanVien: e.target.value})}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
                    placeholder="Nhập họ và tên"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-300 mb-2">Chức Vụ</label>
                    <select 
                      value={formData.ChucVu}
                      onChange={(e) => setFormData({...formData, ChucVu: e.target.value})}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      required
                    >
                      <option value="">Chọn chức vụ</option>
                      <option value="Quản lý hệ thống">Quản lý hệ thống</option>
                      <option value="Quản lý chi nhánh">Quản lý chi nhánh</option>
                      <option value="Nhân viên bán vé">Nhân viên bán vé</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-neutral-300 mb-2">Chi Nhánh</label>
                    <select 
                      value={formData.ChiNhanhID}
                      onChange={(e) => setFormData({...formData, ChiNhanhID: e.target.value})}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      required
                    >
                      <option value="">Chọn chi nhánh</option>
                      {branches.map(b => (
                        <option key={b.ChiNhanhID} value={b.ChiNhanhID}>{b.TenChiNhanh}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-300 mb-2">Tên Đăng Nhập</label>
                    <input
                      type="text"
                      value={formData.UserName}
                      onChange={(e) => setFormData({...formData, UserName: e.target.value})}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
                      placeholder="username"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-300 mb-2">Số Điện Thoại</label>
                    <input
                      type="tel"
                      value={formData.DienThoai}
                      onChange={(e) => setFormData({...formData, DienThoai: e.target.value})}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
                      placeholder="0901234567"
                      required
                    />
                  </div>
                </div>
                {!editingStaff && (
                  <div>
                    <label className="block text-neutral-300 mb-2">Mật Khẩu</label>
                    <input
                      type="password"
                      value={formData.PasswordHash}
                      onChange={(e) => setFormData({...formData, PasswordHash: e.target.value})}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-neutral-500"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                )}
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
                  {editingStaff ? 'Cập Nhật' : 'Thêm Mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Staff Table */}
      <div className="bg-neutral-900 rounded-lg border border-neutral-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-800/50">
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Họ và Tên</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Chức Vụ</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Chi Nhánh</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Tên Đăng Nhập</th>
                <th className="px-6 py-3 text-left text-neutral-400 text-sm">Số Điện Thoại</th>
                <th className="px-6 py-3 text-right text-neutral-400 text-sm">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((s) => (
                <tr key={s.NhanVienID} className="border-b border-neutral-800 hover:bg-neutral-800/50">
                  <td className="px-6 py-4 text-white">{s.TenNhanVien}</td>
                  <td className="px-6 py-4 text-neutral-400">{s.ChucVu}</td>
                  <td className="px-6 py-4 text-neutral-400">{s.TenChiNhanh || 'Tất cả chi nhánh'}</td>
                  <td className="px-6 py-4 text-neutral-400">{s.UserName}</td>
                  <td className="px-6 py-4 text-neutral-400">{s.DienThoai}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(s)}
                        className="p-2 text-red-500 hover:bg-neutral-800 rounded transition-colors"
                        title="Chỉnh sửa"
                      >
                        <Edit2 className="size-4" />
                      </button>
                      <button
                        onClick={async () => {
                          const newPass = prompt('Nhập mật khẩu mới:');
                          if (newPass) {
                            try {
                              const res = await api.updatePassword(s.NhanVienID, '', newPass);
                              if (res.success) alert('Đặt lại mật khẩu thành công!');
                              else alert(res.message);
                            } catch (e: any) {
                              alert('Lỗi: ' + e.message);
                            }
                          }
                        }}
                        className="p-2 text-yellow-500 hover:bg-neutral-800 rounded transition-colors"
                        title="Đặt lại mật khẩu"
                      >
                        <Key className="size-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(s.NhanVienID)}
                        className="p-2 text-red-600 hover:bg-red-950 rounded transition-colors"
                        title="Xóa"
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
