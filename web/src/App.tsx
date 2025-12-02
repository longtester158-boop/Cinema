import { useState, useEffect } from 'react';
import { CustomerBooking } from './components/CustomerBooking';
import { AdminDashboard } from './components/AdminDashboard';

type View = 'customer' | 'admin';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('customer');

  useEffect(() => {
    const handleWorkspaceChange = (event: CustomEvent) => {
      const workspace = event.detail as View;
      setCurrentView(workspace);
    };

    window.addEventListener('workspace-selected', handleWorkspaceChange as EventListener);

    return () => {
      window.removeEventListener('workspace-selected', handleWorkspaceChange as EventListener);
    };
  }, []);

  return (
    <div className="min-h-screen bg-neutral-900">
      {/* Render Current View */}
      {currentView === 'customer' ? <CustomerBooking /> : <AdminDashboard />}
    </div>
  );
}