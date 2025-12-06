import {
  AlertCircle,
  ArrowRight,
  DollarSign,
  Shield,
  CheckCircle2,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { recommendations, risks } from '@/data/mockData';
import { cn } from '@/utils/cn';
import type { RecommendationPriority } from '@/types';

export default function RecommendationsTab() {
  const getPriorityConfig = (priority: RecommendationPriority) => {
    switch (priority) {
      case 'immediate':
        return {
          label: 'Immédiat',
          variant: 'danger' as const,
          bgColor: 'bg-danger/10',
          borderColor: 'border-danger/30',
          textColor: 'text-danger',
        };
      case 'high':
        return {
          label: 'Haute',
          variant: 'warning' as const,
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/30',
          textColor: 'text-warning',
        };
      case 'medium':
        return {
          label: 'Moyenne',
          variant: 'default' as const,
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary/30',
          textColor: 'text-primary-light',
        };
      default:
        return {
          label: priority,
          variant: 'outline' as const,
          bgColor: 'bg-bg-card',
          borderColor: 'border-white/10',
          textColor: 'text-text-secondary',
        };
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'border-danger/30 bg-danger/5';
      case 'medium':
        return 'border-warning/30 bg-warning/5';
      case 'low':
        return 'border-success/30 bg-success/5';
      default:
        return 'border-white/10 bg-bg-card';
    }
  };

  return (
    <div className="space-y-8">
      {/* Recommendations */}
      <section>
        <h2 className="text-xl font-bold text-text-primary mb-4">
          Recommandations Stratégiques
        </h2>
        <div className="space-y-4">
          {recommendations.map((rec, index) => {
            const config = getPriorityConfig(rec.priority);
            return (
              <div
                key={rec.id}
                className={cn(
                  'rounded-lg border p-6 transition-all duration-200 hover:shadow-glow-sm animate-fade-in',
                  config.borderColor,
                  config.bgColor
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        'flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm',
                        config.bgColor,
                        config.textColor,
                        'border',
                        config.borderColor
                      )}
                    >
                      {rec.number}
                    </span>
                    <div>
                      <h3 className="font-semibold text-text-primary text-lg">
                        {rec.title}
                      </h3>
                      <Badge variant={config.variant} size="sm" className="mt-1">
                        Priorité: {config.label}
                      </Badge>
                    </div>
                  </div>
                  {rec.budget && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-elevated rounded-lg border border-white/10">
                      <DollarSign className="w-4 h-4 text-success" />
                      <span className="text-sm font-mono text-text-primary">
                        {rec.budget}
                      </span>
                    </div>
                  )}
                </div>

                {/* Context */}
                <div className="mb-4">
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {rec.context}
                  </p>
                </div>

                {/* Actions */}
                <div className="bg-bg-primary/50 rounded-lg p-4 border border-white/5">
                  <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3">
                    Actions recommandées
                  </h4>
                  <ul className="space-y-2">
                    {rec.actions.map((action, actionIndex) => (
                      <li
                        key={actionIndex}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <ArrowRight
                          className={cn('w-4 h-4 mt-0.5 flex-shrink-0', config.textColor)}
                        />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Risks & Mitigations */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-warning" />
          <h2 className="text-xl font-bold text-text-primary">
            Risques & Mitigations
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {risks.map((risk) => (
            <div
              key={risk.id}
              className={cn(
                'rounded-lg border p-5 transition-all duration-200 hover:shadow-glow-sm',
                getSeverityColor(risk.severity)
              )}
            >
              <div className="flex items-start gap-3 mb-3">
                <AlertCircle
                  className={cn(
                    'w-5 h-5 flex-shrink-0',
                    risk.severity === 'high' && 'text-danger',
                    risk.severity === 'medium' && 'text-warning',
                    risk.severity === 'low' && 'text-success'
                  )}
                />
                <div>
                  <h3 className="font-semibold text-text-primary">
                    {risk.title}
                  </h3>
                  <Badge
                    variant={
                      risk.severity === 'high'
                        ? 'danger'
                        : risk.severity === 'medium'
                        ? 'warning'
                        : 'success'
                    }
                    size="sm"
                    className="mt-1"
                  >
                    {risk.severity === 'high'
                      ? 'Élevé'
                      : risk.severity === 'medium'
                      ? 'Moyen'
                      : 'Faible'}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-text-secondary mb-3">
                {risk.description}
              </p>
              <div className="flex items-start gap-2 pt-3 border-t border-white/10">
                <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                <p className="text-sm text-success/90">{risk.mitigation}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
