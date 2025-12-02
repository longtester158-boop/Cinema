import { useState } from 'react';
import { 
  LayoutDashboard, 
  Film, 
  Calendar, 
  ShoppingCart, 
  Users, 
  BarChart3,
  Menu,
  X,
  LogOut
} from 'lucide-react';
import { DashboardOverview } from './admin/DashboardOverview';
import { MovieManagement } from './admin/MovieManagement';
import { ShowtimeManagement } from './admin/ShowtimeManagement';
import { StaffManagement } from './admin/StaffManagement';
import { RevenueReport } from './admin/RevenueReport';

type View = 'dashboard' | 'movies' | 'showtimes' | 'pos' | 'staff' | 'reports';

export function AdminDashboard() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard' as View, label: 'Tổng Quan', icon: LayoutDashboard },
    { id: 'movies' as View, label: 'Quản Lý Phim', icon: Film },
    { id: 'showtimes' as View, label: 'Lịch Chiếu', icon: Calendar },
    { id: 'pos' as View, label: 'Bán Vé', icon: ShoppingCart },
    { id: 'staff' as View, label: 'Nhân Viên', icon: Users },
    { id: 'reports' as View, label: 'Báo Cáo Doanh Thu', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 flex">
      {/* Sidebar */}
      <aside className={`bg-neutral-900 border-r border-neutral-800 transition-all duration-300 relative flex flex-col ${
        sidebarOpen ? 'w-64' : 'w-20'
      }`}>
        <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <Film className="size-6 text-red-600" />
              <span className="text-white">Hoàng Long Cinema</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-white"
          >
            {sidebarOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <nav className="p-3 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg mb-1 transition-colors ${
                  currentView === item.id
                    ? 'bg-red-600 text-white'
                    : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                <Icon className="size-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-neutral-800">
          <button 
            onClick={() => {
              if (confirm('Bạn có chắc muốn đăng xuất?')) {
                window.dispatchEvent(new CustomEvent('workspace-selected', { detail: 'customer' }));
              }
            }}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-red-500 hover:bg-red-950 hover:text-red-400 transition-colors ${
              !sidebarOpen && 'justify-center'
            }`}
          >
            <LogOut className="size-5" />
            {sidebarOpen && <span>Đăng Xuất</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-neutral-900 border-b border-neutral-800 px-6 py-4">
          <h1 className="text-white text-2xl">
            {menuItems.find(item => item.id === currentView)?.label}
          </h1>
        </header>

        <div className="p-6">
          {currentView === 'dashboard' && <DashboardOverview />}
          {currentView === 'movies' && <MovieManagement />}
          {currentView === 'showtimes' && <ShowtimeManagement />}
          {currentView === 'pos' && (
            <div className="bg-neutral-900 rounded-lg p-8 text-center border border-neutral-800">
              <ShoppingCart className="size-12 text-neutral-600 mx-auto mb-4" />
              <h2 className="text-neutral-300 text-xl mb-2">Chức năng Bán Vé</h2>
              <p className="text-neutral-500">Giao diện bán vé tại quầy sẽ được hiển thị ở đây</p>
            </div>
          )}
          {currentView === 'staff' && <StaffManagement />}
          {currentView === 'reports' && <RevenueReport />}
        </div>
      </main>
    </div>
  );
}