// NexInsider Types

export type CompetitorType = 'direct' | 'indirect' | 'emerging';
export type AlertPriority = 'critical' | 'high' | 'medium';
export type RecommendationPriority = 'immediate' | 'high' | 'medium';
export type PresenceLevel = 'Forte' | 'Moyenne' | 'Émergente' | 'Faible';

export interface Competitor {
  id: string;
  name: string;
  flag: string;
  country: string;
  type: CompetitorType;
  description: string;
  funding: string;
  valuation: string;
  team: string;
  presence: PresenceLevel;
  partners: string;
  website?: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  priority: AlertPriority;
  source: string;
  timestamp: Date;
  tags: string[];
  read?: boolean;
}

export interface Recommendation {
  id: string;
  number: number;
  title: string;
  priority: RecommendationPriority;
  context: string;
  actions: string[];
  budget?: string;
  timeline?: string;
}

export interface Risk {
  id: string;
  title: string;
  description: string;
  mitigation: string;
  severity: 'high' | 'medium' | 'low';
}

export interface AIAnalysis {
  confidence: number;
  lastUpdate: Date;
  threats: string[];
  neutral: string[];
  opportunities: string[];
  marketEvolution: {
    technology: string[];
    regulation: string[];
    market: string[];
    funding: string[];
  };
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: Date;
  type: 'positive' | 'negative' | 'neutral';
  url?: string;
}

export interface KPI {
  id: string;
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: string;
}

export interface SWOT {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface CompanyProfile {
  name: string;
  logo?: string;
  description: string;
  positioning: string;
  targetMarket: string;
  businessContext: string;
  kpis: KPI[];
  swot: SWOT;
  strategicInsights: StrategicInsight[];
}

export interface StrategicInsight {
  id: string;
  title: string;
  description: string;
  type: 'opportunity' | 'risk' | 'trend' | 'action';
}

export interface WatchSource {
  id: string;
  name: string;
  icon?: string;
  enabled: boolean;
  category: 'news' | 'social' | 'research' | 'financial';
}

export interface NotificationSettings {
  email: boolean;
  slack: boolean;
  sms: boolean;
  inApp: boolean;
}

export interface AISettings {
  confidenceThreshold: number;
  analysisFrequency: 'realtime' | 'hourly' | 'daily' | 'weekly';
  alertSensitivity: 'high' | 'medium' | 'low';
}

export interface Integration {
  id: string;
  name: string;
  icon?: string;
  connected: boolean;
  lastSync?: Date;
}

export interface Settings {
  sources: WatchSource[];
  watchedCompetitors: Competitor[];
  ai: AISettings;
  alertFrequency: string;
  notifications: NotificationSettings;
  integrations: Integration[];
}

export type TabId =
  | 'profile'
  | 'competitors'
  | 'dataset'
  | 'analysis'
  | 'recommendations'
  | 'alerts'
  | 'settings';

export interface Tab {
  id: TabId;
  label: string;
  icon: string;
  badge?: number;
}
