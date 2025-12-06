import {
  Building2,
  Users,
  Database,
  Brain,
  Lightbulb,
  Bell,
  Settings,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAppStore } from '@/store/appStore';
import type { TabId } from '@/types';

interface NavItem {
  id: TabId;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export default function Navigation() {
  const { activeTab, setActiveTab, unreadAlertCount } = useAppStore();

  const navItems: NavItem[] = [
    {
      id: 'profile',
      label: 'Profil',
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      id: 'competitors',
      label: 'Concurrents',
      icon: <Users className="w-4 h-4" />,
    },
    {
      id: 'dataset',
      label: 'Dataset',
      icon: <Database className="w-4 h-4" />,
    },
    {
      id: 'analysis',
      label: 'Analyse IA',
      icon: <Brain className="w-4 h-4" />,
    },
    {
      id: 'recommendations',
      label: 'Recommandations',
      icon: <Lightbulb className="w-4 h-4" />,
    },
    {
      id: 'alerts',
      label: 'Alertes',
      icon: <Bell className="w-4 h-4" />,
      badge: unreadAlertCount,
    },
    {
      id: 'settings',
      label: 'Configuration',
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  return (
    <nav className="w-full border-b border-white/5 bg-bg-secondary/50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-1 py-2 overflow-x-auto scrollbar-hide">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                'nav-tab relative',
                activeTab === item.id && 'active'
              )}
            >
              {item.icon}
              <span className="hidden sm:inline">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-danger rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
