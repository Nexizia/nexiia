import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TabId, Settings, CompetitorType, AlertPriority } from '@/types';
import { defaultSettings, alerts } from '@/data/mockData';

interface AppState {
  // Navigation
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;

  // Filters
  competitorFilter: CompetitorType | 'all';
  setCompetitorFilter: (filter: CompetitorType | 'all') => void;
  alertFilter: AlertPriority | 'all';
  setAlertFilter: (filter: AlertPriority | 'all') => void;

  // Settings
  settings: Settings;
  updateSettings: (settings: Partial<Settings>) => void;
  toggleSource: (sourceId: string) => void;
  updateAIConfidence: (value: number) => void;
  toggleNotification: (channel: keyof Settings['notifications']) => void;

  // Alerts
  unreadAlertCount: number;
  markAlertAsRead: (alertId: string) => void;
  readAlerts: string[];

  // UI State
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Navigation
      activeTab: 'profile',
      setActiveTab: (tab) => set({ activeTab: tab }),

      // Filters
      competitorFilter: 'all',
      setCompetitorFilter: (filter) => set({ competitorFilter: filter }),
      alertFilter: 'all',
      setAlertFilter: (filter) => set({ alertFilter: filter }),

      // Settings
      settings: defaultSettings,
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
      toggleSource: (sourceId) =>
        set((state) => ({
          settings: {
            ...state.settings,
            sources: state.settings.sources.map((source) =>
              source.id === sourceId
                ? { ...source, enabled: !source.enabled }
                : source
            ),
          },
        })),
      updateAIConfidence: (value) =>
        set((state) => ({
          settings: {
            ...state.settings,
            ai: { ...state.settings.ai, confidenceThreshold: value },
          },
        })),
      toggleNotification: (channel) =>
        set((state) => ({
          settings: {
            ...state.settings,
            notifications: {
              ...state.settings.notifications,
              [channel]: !state.settings.notifications[channel],
            },
          },
        })),

      // Alerts
      unreadAlertCount: alerts.filter((a) => a.priority === 'critical' || a.priority === 'high').length,
      readAlerts: [],
      markAlertAsRead: (alertId) =>
        set((state) => {
          const newReadAlerts = [...state.readAlerts, alertId];
          const unreadCount = alerts.filter(
            (a) =>
              !newReadAlerts.includes(a.id) &&
              (a.priority === 'critical' || a.priority === 'high')
          ).length;
          return {
            readAlerts: newReadAlerts,
            unreadAlertCount: unreadCount,
          };
        }),

      // UI State
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'nexinsider-storage',
      partialize: (state) => ({
        settings: state.settings,
        readAlerts: state.readAlerts,
      }),
    }
  )
);
