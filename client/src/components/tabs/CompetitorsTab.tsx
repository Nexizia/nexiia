import { useState } from 'react';
import {
  ExternalLink,
  DollarSign,
  Users,
  Globe,
  Building,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { competitors } from '@/data/mockData';
import { cn } from '@/utils/cn';
import type { CompetitorType, Competitor } from '@/types';

type FilterType = CompetitorType | 'all';

export default function CompetitorsTab() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filters: { id: FilterType; label: string }[] = [
    { id: 'all', label: 'Tous' },
    { id: 'direct', label: 'Directs' },
    { id: 'indirect', label: 'Indirects' },
    { id: 'emerging', label: 'Émergents' },
  ];

  const filteredCompetitors =
    filter === 'all'
      ? competitors
      : competitors.filter((c) => c.type === filter);

  const getTypeBadgeVariant = (type: CompetitorType) => {
    switch (type) {
      case 'direct':
        return 'success';
      case 'indirect':
        return 'warning';
      case 'emerging':
        return 'purple';
      default:
        return 'default';
    }
  };

  const getTypeLabel = (type: CompetitorType) => {
    switch (type) {
      case 'direct':
        return 'Direct';
      case 'indirect':
        return 'Indirect';
      case 'emerging':
        return 'Émergent';
      default:
        return type;
    }
  };

  const getPresenceColor = (presence: string) => {
    switch (presence) {
      case 'Forte':
        return 'text-success';
      case 'Moyenne':
        return 'text-warning';
      case 'Émergente':
        return 'text-purple';
      case 'Faible':
        return 'text-text-muted';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Surveillance Concurrentielle
          </h2>
          <p className="text-sm text-text-muted mt-1">
            {filteredCompetitors.length} concurrent{filteredCompetitors.length > 1 ? 's' : ''} surveillé{filteredCompetitors.length > 1 ? 's' : ''}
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
              className={cn(
                filter === f.id && 'shadow-glow-sm'
              )}
            >
              {f.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Competitors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredCompetitors.map((competitor, index) => (
          <CompetitorCard
            key={competitor.id}
            competitor={competitor}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function CompetitorCard({
  competitor,
  index,
}: {
  competitor: Competitor;
  index: number;
}) {
  const getTypeBadgeVariant = (type: CompetitorType) => {
    switch (type) {
      case 'direct':
        return 'success';
      case 'indirect':
        return 'warning';
      case 'emerging':
        return 'purple';
      default:
        return 'default';
    }
  };

  const getTypeLabel = (type: CompetitorType) => {
    switch (type) {
      case 'direct':
        return 'Direct';
      case 'indirect':
        return 'Indirect';
      case 'emerging':
        return 'Émergent';
      default:
        return type;
    }
  };

  const getPresenceColor = (presence: string) => {
    switch (presence) {
      case 'Forte':
        return 'text-success';
      case 'Moyenne':
        return 'text-warning';
      case 'Émergente':
        return 'text-purple';
      case 'Faible':
        return 'text-text-muted';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div
      className="bg-bg-card rounded-lg border border-white/5 p-5 hover:border-primary/30 hover:shadow-glow-sm transition-all duration-200 animate-fade-in"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{competitor.flag}</span>
          <div>
            <h3 className="font-semibold text-text-primary">
              {competitor.name}
            </h3>
            <p className="text-xs text-text-muted">{competitor.country}</p>
          </div>
        </div>
        <Badge variant={getTypeBadgeVariant(competitor.type) as 'success' | 'warning' | 'purple'}>
          {getTypeLabel(competitor.type)}
        </Badge>
      </div>

      {/* Description */}
      <p className="text-sm text-text-secondary mb-4 line-clamp-2">
        {competitor.description}
      </p>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-2 bg-bg-elevated rounded-lg">
          <DollarSign className="w-4 h-4 text-primary-light mx-auto mb-1" />
          <p className="text-xs text-text-muted">Funding</p>
          <p className="text-sm font-semibold text-text-primary font-mono">
            {competitor.funding}
          </p>
        </div>
        <div className="text-center p-2 bg-bg-elevated rounded-lg">
          <Users className="w-4 h-4 text-success mx-auto mb-1" />
          <p className="text-xs text-text-muted">Équipe</p>
          <p className="text-sm font-semibold text-text-primary font-mono">
            {competitor.team}
          </p>
        </div>
        <div className="text-center p-2 bg-bg-elevated rounded-lg">
          <Globe className="w-4 h-4 text-warning mx-auto mb-1" />
          <p className="text-xs text-text-muted">Présence</p>
          <p
            className={cn(
              'text-sm font-semibold font-mono',
              getPresenceColor(competitor.presence)
            )}
          >
            {competitor.presence}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div className="flex items-center gap-1.5 text-xs text-text-muted">
          <Building className="w-3 h-3" />
          <span>{competitor.partners}</span>
        </div>
        <span className="text-xs text-text-muted font-mono">
          {competitor.valuation}
        </span>
      </div>
    </div>
  );
}
