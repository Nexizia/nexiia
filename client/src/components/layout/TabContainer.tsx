import { useAppStore } from '@/store/appStore';
import ProfileTab from '@/components/tabs/ProfileTab';
import CompetitorsTab from '@/components/tabs/CompetitorsTab';
import DatasetTab from '@/components/tabs/DatasetTab';
import AnalysisTab from '@/components/tabs/AnalysisTab';
import RecommendationsTab from '@/components/tabs/RecommendationsTab';
import AlertsTab from '@/components/tabs/AlertsTab';
import SettingsTab from '@/components/tabs/SettingsTab';

export default function TabContainer() {
  const { activeTab } = useAppStore();

  const renderTab = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileTab />;
      case 'competitors':
        return <CompetitorsTab />;
      case 'dataset':
        return <DatasetTab />;
      case 'analysis':
        return <AnalysisTab />;
      case 'recommendations':
        return <RecommendationsTab />;
      case 'alerts':
        return <AlertsTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <ProfileTab />;
    }
  };

  return (
    <main className="container max-w-7xl mx-auto px-4 sm:px-6 py-6 relative z-10">
      <div className="animate-fade-in">{renderTab()}</div>
    </main>
  );
}
