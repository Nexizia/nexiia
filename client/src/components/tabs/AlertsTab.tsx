import { useState } from 'react';
import {
  AlertTriangle,
  AlertCircle,
  Info,
  Clock,
  ExternalLink,
  Tag,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { alerts } from '@/data/mockData';
import { cn } from '@/utils/cn';
import type { AlertPriority } from '@/types';

type FilterType = AlertPriority | 'all';

export default function AlertsTab() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filters: { id: FilterType; label: string; count: number }[] = [
    { id: 'all', label: 'Toutes', count: alerts.length },
    {
      id: 'critical',
      label: 'Critiques',
      count: alerts.filter((a) => a.priority === 'critical').length,
    },
    {
      id: 'high',
      label: 'Importantes',
      count: alerts.filter((a) => a.priority === 'high').length,
    },
    {
      id: 'medium',
      label: 'Modérées',
      count: alerts.filter((a) => a.priority === 'medium').length,
    },
  ];

  const filteredAlerts =
    filter === 'all' ? alerts : alerts.filter((a) => a.priority === filter);

  const formatTimeAgo = (date: Date) => {
    const diff = Date.now() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Il y a quelques minutes';
    if (hours === 1) return 'Il y a 1h';
    if (hours < 24) return `Il y a ${hours}h`;
    const days = Math.floor(hours / 24);
    return `Il y a ${days}j`;
  };

  const getPriorityConfig = (priority: AlertPriority) => {
    switch (priority) {
      case 'critical':
        return {
          icon: <AlertTriangle className="w-5 h-5" />,
          borderColor: 'border-l-danger',
          bgColor: 'bg-danger/5',
          iconColor: 'text-danger',
          badgeVariant: 'danger' as const,
          label: 'Critique',
        };
      case 'high':
        return {
          icon: <AlertCircle className="w-5 h-5" />,
          borderColor: 'border-l-warning',
          bgColor: 'bg-warning/5',
          iconColor: 'text-warning',
          badgeVariant: 'warning' as const,
          label: 'Important',
        };
      case 'medium':
        return {
          icon: <Info className="w-5 h-5" />,
          borderColor: 'border-l-primary',
          bgColor: 'bg-primary/5',
          iconColor: 'text-primary-light',
          badgeVariant: 'default' as const,
          label: 'Modéré',
        };
      default:
        return {
          icon: <Info className="w-5 h-5" />,
          borderColor: 'border-l-white/20',
          bgColor: 'bg-bg-card',
          iconColor: 'text-text-muted',
          badgeVariant: 'outline' as const,
          label: priority,
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Centre d'Alertes
          </h2>
          <p className="text-sm text-text-muted mt-1">
            {filteredAlerts.length} alerte{filteredAlerts.length > 1 ? 's' : ''}{' '}
            {filter !== 'all' && `(${filters.find((f) => f.id === filter)?.label})`}
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          {filters.map((f) => (
            <Button
              key={f.id}
              variant={filter === f.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f.id)}
              className={cn(filter === f.id && 'shadow-glow-sm')}
            >
              {f.label}
              <span
                className={cn(
                  'ml-1.5 px-1.5 py-0.5 text-[10px] rounded-full',
                  filter === f.id
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-text-muted'
                )}
              >
                {f.count}
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.map((alert, index) => {
          const config = getPriorityConfig(alert.priority);
          return (
            <div
              key={alert.id}
              className={cn(
                'rounded-lg border border-white/5 border-l-4 p-5 transition-all duration-200',
                'hover:border-white/10 hover:shadow-glow-sm animate-fade-in',
                config.borderColor,
                config.bgColor
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={cn('flex-shrink-0 mt-0.5', config.iconColor)}>
                  {config.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-text-primary">
                      {alert.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant={config.badgeVariant} size="sm">
                        {config.label}
                      </Badge>
                      <span className="text-xs text-text-muted flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatTimeAgo(alert.timestamp)}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary mb-3">
                    {alert.description}
                  </p>

                  {/* Tags & Source */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-text-muted flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      {alert.source}
                    </span>
                    <span className="text-text-muted">•</span>
                    {alert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] bg-white/5 text-text-muted rounded border border-white/10"
                      >
                        <Tag className="w-2.5 h-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredAlerts.length === 0 && (
        <div className="text-center py-12">
          <Info className="w-12 h-12 text-text-muted mx-auto mb-3" />
          <p className="text-text-secondary">
            Aucune alerte dans cette catégorie
          </p>
        </div>
      )}
    </div>
  );
}
