import { Bell, Activity } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { Badge } from '@/components/ui/Badge';

export default function Header() {
  const { unreadAlertCount, setActiveTab } = useAppStore();

  const handleAlertClick = () => {
    setActiveTab('alerts');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-bg-primary/80 backdrop-blur-header">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-4">
            <img
              src="https://nexize.com/wp-content/uploads/2021/07/nexize-favicon-1.png"
              alt="Nexize Logo"
              className="h-8 w-8"
            />
            <div className="flex flex-col">
              <span className="font-bold text-lg text-text-primary">
                Nex<span className="text-primary-light">Insider</span>
              </span>
              <span className="text-[10px] text-text-muted -mt-1">
                by Gorillias/Nexize
              </span>
            </div>
          </div>

          {/* Status & Alerts */}
          <div className="flex items-center gap-4">
            {/* Active Status */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-success/10 rounded-full border border-success/20">
              <span className="status-dot active" />
              <span className="text-xs text-success font-medium">
                Veille active 24/7
              </span>
              <Activity className="w-3 h-3 text-success animate-pulse" />
            </div>

            {/* Alert Badge */}
            <button
              onClick={handleAlertClick}
              className="relative p-2 rounded-lg bg-bg-card border border-white/5 hover:border-primary/30 hover:shadow-glow-sm transition-all duration-200"
            >
              <Bell className="w-5 h-5 text-text-secondary" />
              {unreadAlertCount > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-danger rounded-full">
                  {unreadAlertCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
