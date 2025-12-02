import { Film, LayoutDashboard } from 'lucide-react';

interface WorkspaceSelectionProps {
  staffName: string;
  onSelect: (workspace: 'customer' | 'admin') => void;
  onClose: () => void;
}

export function WorkspaceSelection({ staffName, onSelect, onClose }: WorkspaceSelectionProps) {
  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 rounded-lg max-w-4xl w-full border border-neutral-800">
        <div className="px-6 py-4 border-b border-neutral-800">
          <h2 className="text-white text-xl">Chào mừng, {staffName}</h2>
          <p className="text-neutral-400 text-sm mt-1">Chọn không gian làm việc của bạn</p>
        </div>
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Booking Workspace */}
            <button
              onClick={() => onSelect('customer')}
              className="group bg-neutral-800 hover:bg-neutral-700 border-2 border-neutral-700 hover:border-red-600 rounded-lg p-8 transition-all text-left"
            >
              <div className="size-16 bg-red-950 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
                <Film className="size-8 text-red-500 group-hover:text-white" />
              </div>
              <h3 className="text-white text-xl mb-2">Đặt Vé</h3>
              <p className="text-neutral-400">
                Giao diện đặt vé cho khách hàng. Xem phim, chọn suất chiếu và đặt vé.
              </p>
            </button>

            {/* Admin Dashboard Workspace */}
            <button
              onClick={() => onSelect('admin')}
              className="group bg-neutral-800 hover:bg-neutral-700 border-2 border-neutral-700 hover:border-red-600 rounded-lg p-8 transition-all text-left"
            >
              <div className="size-16 bg-red-950 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
                <LayoutDashboard className="size-8 text-red-500 group-hover:text-white" />
              </div>
              <h3 className="text-white text-xl mb-2">Quản Trị</h3>
              <p className="text-neutral-400">
                Quản lý phim, suất chiếu, nhân viên và xem báo cáo doanh thu.
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
