import {
  Users,
  AlertTriangle,
  TrendingUp,
  Clock,
  Target,
  Globe,
  Briefcase,
  Zap,
  AlertCircle,
  TrendingDown,
  Lightbulb,
} from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import { Badge } from '@/components/ui/Badge';
import { companyProfile } from '@/data/mockData';
import { cn } from '@/utils/cn';

export default function ProfileTab() {
  const { kpis, swot, strategicInsights, positioning, targetMarket, businessContext } =
    companyProfile;

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity':
        return <Lightbulb className="w-5 h-5 text-success" />;
      case 'risk':
        return <AlertCircle className="w-5 h-5 text-danger" />;
      case 'trend':
        return <TrendingUp className="w-5 h-5 text-primary-light" />;
      case 'action':
        return <Zap className="w-5 h-5 text-warning" />;
      default:
        return <Lightbulb className="w-5 h-5 text-text-muted" />;
    }
  };

  const getInsightBgColor = (type: string) => {
    switch (type) {
      case 'opportunity':
        return 'border-success/30 bg-success/5';
      case 'risk':
        return 'border-danger/30 bg-danger/5';
      case 'trend':
        return 'border-primary/30 bg-primary/5';
      case 'action':
        return 'border-warning/30 bg-warning/5';
      default:
        return 'border-white/10 bg-bg-card';
    }
  };

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <section>
        <h2 className="text-xl font-bold text-text-primary mb-4">
          Indicateurs Clés
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label={kpis[0].label}
            value={kpis[0].value}
            change={kpis[0].change}
            changeType={kpis[0].changeType}
            icon={<Users className="w-5 h-5" />}
          />
          <StatCard
            label={kpis[1].label}
            value={kpis[1].value}
            change={kpis[1].change}
            changeType={kpis[1].changeType}
            icon={<AlertTriangle className="w-5 h-5" />}
          />
          <StatCard
            label={kpis[2].label}
            value={kpis[2].value}
            change={kpis[2].change}
            changeType={kpis[2].changeType}
            icon={<TrendingUp className="w-5 h-5" />}
          />
          <StatCard
            label={kpis[3].label}
            value={kpis[3].value}
            change={kpis[3].change}
            changeType={kpis[3].changeType}
            icon={<Clock className="w-5 h-5" />}
          />
        </div>
      </section>

      {/* Company Context Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-bg-card rounded-lg border border-white/5 p-6 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Target className="w-5 h-5 text-primary-light" />
            </div>
            <h3 className="font-semibold text-text-primary">Positionnement</h3>
          </div>
          <p className="text-text-secondary text-sm leading-relaxed">
            {positioning}
          </p>
        </div>

        <div className="bg-bg-card rounded-lg border border-white/5 p-6 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-success/10 rounded-lg">
              <Globe className="w-5 h-5 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary">Marché Cible</h3>
          </div>
          <p className="text-text-secondary text-sm leading-relaxed">
            {targetMarket}
          </p>
        </div>

        <div className="bg-bg-card rounded-lg border border-white/5 p-6 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-warning/10 rounded-lg">
              <Briefcase className="w-5 h-5 text-warning" />
            </div>
            <h3 className="font-semibold text-text-primary">Contexte Business</h3>
          </div>
          <p className="text-text-secondary text-sm leading-relaxed">
            {businessContext}
          </p>
        </div>
      </section>

      {/* SWOT Analysis */}
      <section>
        <h2 className="text-xl font-bold text-text-primary mb-4">
          Analyse SWOT IA
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths */}
          <div className="bg-bg-card rounded-lg border border-success/30 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-success/20 rounded">
                <TrendingUp className="w-4 h-4 text-success" />
              </div>
              <h3 className="font-semibold text-success">Forces</h3>
            </div>
            <ul className="space-y-2">
              {swot.strengths.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="text-success mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="bg-bg-card rounded-lg border border-warning/30 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-warning/20 rounded">
                <TrendingDown className="w-4 h-4 text-warning" />
              </div>
              <h3 className="font-semibold text-warning">Faiblesses</h3>
            </div>
            <ul className="space-y-2">
              {swot.weaknesses.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="text-warning mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="bg-bg-card rounded-lg border border-primary/30 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-primary/20 rounded">
                <Lightbulb className="w-4 h-4 text-primary-light" />
              </div>
              <h3 className="font-semibold text-primary-light">Opportunités</h3>
            </div>
            <ul className="space-y-2">
              {swot.opportunities.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="text-primary-light mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Threats */}
          <div className="bg-bg-card rounded-lg border border-danger/30 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-danger/20 rounded">
                <AlertTriangle className="w-4 h-4 text-danger" />
              </div>
              <h3 className="font-semibold text-danger">Menaces</h3>
            </div>
            <ul className="space-y-2">
              {swot.threats.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="text-danger mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Strategic Insights */}
      <section>
        <h2 className="text-xl font-bold text-text-primary mb-4">
          Insights Stratégiques
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {strategicInsights.map((insight) => (
            <div
              key={insight.id}
              className={cn(
                'rounded-lg border p-5 transition-all duration-200 hover:shadow-glow-sm',
                getInsightBgColor(insight.type)
              )}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {getInsightIcon(insight.type)}
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary mb-1">
                    {insight.title}
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
