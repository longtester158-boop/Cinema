import { X, LogIn } from 'lucide-react';

interface LoginRequiredModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export function LoginRequiredModal({ isOpen, onClose, onLogin }: LoginRequiredModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 rounded-lg max-w-md w-full border border-neutral-800">
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between">
          <h2 className="text-white text-xl">Yêu Cầu Đăng Nhập</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-white"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="p-6 text-center">
          <div className="size-16 bg-red-950 rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn className="size-8 text-red-500" />
          </div>
          <h3 className="text-white text-lg mb-2">Bạn cần đăng nhập</h3>
          <p className="text-neutral-400 mb-6">
            Vui lòng đăng nhập để sử dụng tính năng này
          </p>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              Hủy
            </button>
            <button
              onClick={() => {
                onClose();
                onLogin();
              }}
              className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Đăng Nhập
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
