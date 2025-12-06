import {
  Brain,
  AlertTriangle,
  Minus,
  TrendingUp,
  Cpu,
  Scale,
  Coins,
  Newspaper,
  ExternalLink,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { aiAnalysis, newsFeed } from '@/data/mockData';
import { cn } from '@/utils/cn';

export default function AnalysisTab() {
  const { confidence, threats, neutral, opportunities, marketEvolution } = aiAnalysis;

  const formatTimeAgo = (date: Date) => {
    const diff = Date.now() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Il y a quelques minutes';
    if (hours === 1) return 'Il y a 1h';
    if (hours < 24) return `Il y a ${hours}h`;
    const days = Math.floor(hours / 24);
    return `Il y a ${days}j`;
  };

  return (
    <div className="space-y-8">
      {/* AI Module Header */}
      <section className="bg-bg-card rounded-lg border border-primary/30 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/20 rounded-lg animate-glow-pulse">
              <Brain className="w-6 h-6 text-primary-light" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                Module d'Analyse IA
              </h2>
              <p className="text-sm text-text-muted">
                Dernière mise à jour: {formatTimeAgo(aiAnalysis.lastUpdate)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-text-secondary">Indice de confiance</span>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-bg-elevated rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary-bright transition-all duration-1000"
                  style={{ width: `${confidence}%` }}
                />
              </div>
              <span className="text-lg font-bold text-primary-light font-mono">
                {confidence}%
              </span>
            </div>
          </div>
        </div>

        {/* Predictions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Threats */}
          <div className="bg-danger/5 border border-danger/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-danger" />
              <h3 className="font-semibold text-danger">
                Menaces ({threats.length})
              </h3>
            </div>
            <ul className="space-y-2">
              {threats.map((threat, index) => (
                <li
                  key={index}
                  className="text-sm text-text-secondary flex items-start gap-2"
                >
                  <span className="text-danger mt-0.5">•</span>
                  {threat}
                </li>
              ))}
            </ul>
          </div>

          {/* Neutral */}
          <div className="bg-white/5 border border-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Minus className="w-5 h-5 text-text-muted" />
              <h3 className="font-semibold text-text-secondary">
                Neutres ({neutral.length})
              </h3>
            </div>
            <ul className="space-y-2">
              {neutral.map((item, index) => (
                <li
                  key={index}
                  className="text-sm text-text-secondary flex items-start gap-2"
                >
                  <span className="text-text-muted mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="bg-success/5 border border-success/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-success" />
              <h3 className="font-semibold text-success">
                Opportunités ({opportunities.length})
              </h3>
            </div>
            <ul className="space-y-2">
              {opportunities.map((opportunity, index) => (
                <li
                  key={index}
                  className="text-sm text-text-secondary flex items-start gap-2"
                >
                  <span className="text-success mt-0.5">•</span>
                  {opportunity}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Market Evolution */}
      <section>
        <h2 className="text-xl font-bold text-text-primary mb-4">
          Évolution du Marché
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Technology */}
          <div className="bg-bg-card rounded-lg border border-white/5 p-5 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Cpu className="w-4 h-4 text-primary-light" />
              </div>
              <h3 className="font-semibold text-text-primary">Technologie</h3>
            </div>
            <ul className="space-y-2">
              {marketEvolution.technology.map((item, index) => (
                <li
                  key={index}
                  className="text-sm text-text-secondary flex items-start gap-2"
                >
                  <span className="text-primary-light mt-0.5">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Regulation */}
          <div className="bg-bg-card rounded-lg border border-white/5 p-5 hover:border-warning/30 transition-colors">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-warning/10 rounded-lg">
                <Scale className="w-4 h-4 text-warning" />
              </div>
              <h3 className="font-semibold text-text-primary">Réglementation</h3>
            </div>
            <ul className="space-y-2">
              {marketEvolution.regulation.map((item, index) => (
                <li
                  key={index}
                  className="text-sm text-text-secondary flex items-start gap-2"
                >
                  <span className="text-warning mt-0.5">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Market */}
          <div className="bg-bg-card rounded-lg border border-white/5 p-5 hover:border-success/30 transition-colors">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-success/10 rounded-lg">
                <TrendingUp className="w-4 h-4 text-success" />
              </div>
              <h3 className="font-semibold text-text-primary">Marché</h3>
            </div>
            <ul className="space-y-2">
              {marketEvolution.market.map((item, index) => (
                <li
                  key={index}
                  className="text-sm text-text-secondary flex items-start gap-2"
                >
                  <span className="text-success mt-0.5">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Funding */}
          <div className="bg-bg-card rounded-lg border border-white/5 p-5 hover:border-purple/30 transition-colors">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-purple/10 rounded-lg">
                <Coins className="w-4 h-4 text-purple" />
              </div>
              <h3 className="font-semibold text-text-primary">Funding</h3>
            </div>
            <ul className="space-y-2">
              {marketEvolution.funding.map((item, index) => (
                <li
                  key={index}
                  className="text-sm text-text-secondary flex items-start gap-2"
                >
                  <span className="text-purple mt-0.5">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* News Feed */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-text-primary">
            Flux d'Actualités
          </h2>
          <div className="live-indicator">LIVE</div>
        </div>
        <div className="bg-bg-card rounded-lg border border-white/5 divide-y divide-white/5">
          {newsFeed.map((news) => (
            <div
              key={news.id}
              className="p-4 hover:bg-white/[0.02] transition-colors flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    'w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0',
                    news.type === 'positive' && 'bg-success',
                    news.type === 'negative' && 'bg-danger',
                    news.type === 'neutral' && 'bg-text-muted'
                  )}
                />
                <div>
                  <p className="text-sm text-text-primary font-medium">
                    {news.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Newspaper className="w-3 h-3 text-text-muted" />
                    <span className="text-xs text-text-muted">{news.source}</span>
                    <span className="text-xs text-text-muted">•</span>
                    <span className="text-xs text-text-muted">
                      {formatTimeAgo(news.date)}
                    </span>
                  </div>
                </div>
              </div>
              <button className="p-1.5 text-text-muted hover:text-primary-light transition-colors">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
