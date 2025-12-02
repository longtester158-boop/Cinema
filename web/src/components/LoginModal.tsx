import { useState } from 'react';
import { X, Phone, Mail, User, Lock } from 'lucide-react';
import { WorkspaceSelection } from './WorkspaceSelection';
import api from '../services/api';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userData: { name: string; type: 'customer' | 'staff' }) => void;
}

export function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [loginType, setLoginType] = useState<'customer' | 'staff'>('customer');
  const [showWorkspaceSelection, setShowWorkspaceSelection] = useState(false);
  const [staffData, setStaffData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  const handleStaffLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.staffLogin(username, password);
      
      if (response.success) {
        const staffInfo = {
          name: response.data.TenNhanVien,
          type: 'staff' as const,
          role: response.data.ChucVu,
          data: response.data
        };
        setStaffData(staffInfo);
        setShowWorkspaceSelection(true);
      } else {
        setError(response.message || 'Đăng nhập thất bại');
      }
    } catch (err: any) {
      setError('Lỗi kết nối server');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const validatePhone = (phoneNumber: string): boolean => {
    // Số điện thoại Việt Nam: 10 số, bắt đầu bằng 0
    const phoneRegex = /^0[0-9]{9}$/;
    return phoneRegex.test(phoneNumber);
  };

  const handleCustomerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!phone) {
      setError('Vui lòng nhập số điện thoại');
      return;
    }
    
    if (!validatePhone(phone)) {
      setError('Số điện thoại không hợp lệ. Vui lòng nhập 10 số, bắt đầu bằng 0');
      return;
    }
    
    onLoginSuccess({
      name: 'Khách hàng',
      type: 'customer'
    });
  };

  const handleWorkspaceSelect = (workspace: 'customer' | 'admin') => {
    if (workspace === 'admin') {
      window.dispatchEvent(new CustomEvent('workspace-selected', { detail: 'admin' }));
    }
    onLoginSuccess(staffData);
  };

  if (!isOpen) return null;

  if (showWorkspaceSelection && staffData) {
    return (
      <WorkspaceSelection
        staffName={staffData.name}
        onSelect={handleWorkspaceSelect}
        onClose={() => {
          setShowWorkspaceSelection(false);
          onClose();
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 rounded-lg max-w-md w-full border border-neutral-800">
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between">
          <h2 className="text-white text-xl">Đăng Nhập</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-white"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Login Type Tabs */}
          <div className="flex gap-2 mb-6 bg-neutral-800 p-1 rounded-lg">
            <button
              onClick={() => setLoginType('customer')}
              className={`flex-1 py-2 rounded-lg transition-colors ${
                loginType === 'customer'
                  ? 'bg-red-600 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Khách Hàng
            </button>
            <button
              onClick={() => setLoginType('staff')}
              className={`flex-1 py-2 rounded-lg transition-colors ${
                loginType === 'staff'
                  ? 'bg-red-600 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Nhân Viên
            </button>
          </div>

          {/* Customer Login Form */}
          {loginType === 'customer' && (
            <form onSubmit={handleCustomerLogin} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-950 border border-red-600 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-neutral-300 mb-2">Số Điện Thoại</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-500" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    placeholder="0912345678"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-neutral-300 mb-2">Email (tùy chọn)</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-500" />
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Đăng Nhập
              </button>
            </form>
          )}

          {/* Staff Login Form */}
          {loginType === 'staff' && (
            <form onSubmit={handleStaffLogin} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-950 border border-red-600 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-neutral-300 mb-2">Tên Đăng Nhập</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-500" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    placeholder="admin"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-neutral-300 mb-2">Mật Khẩu</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-neutral-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-neutral-800 border border-neutral-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                {loading ? 'Đang đăng nhập...' : 'Đăng Nhập'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
