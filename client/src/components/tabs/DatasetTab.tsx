import { Download, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { competitors } from '@/data/mockData';
import { cn } from '@/utils/cn';
import type { CompetitorType } from '@/types';

export default function DatasetTab() {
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

  const handleExport = () => {
    const headers = ['Nom', 'Pays', 'Type', 'Funding', 'Valuation', 'Team', 'Présence', 'Partners'];
    const rows = competitors.map(c => [
      c.name,
      c.country,
      c.type,
      c.funding,
      c.valuation,
      c.team,
      c.presence,
      c.partners
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexinsider_competitors.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Dataset Concurrentiel
          </h2>
          <p className="text-sm text-text-muted mt-1">
            {competitors.length} entrées dans la base de données
          </p>
        </div>
        <Button onClick={handleExport} variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Exporter CSV
        </Button>
      </div>

      {/* Table Container */}
      <div className="bg-bg-card rounded-lg border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-white/10 bg-bg-elevated/50">
                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">
                  <div className="flex items-center gap-2 cursor-pointer hover:text-text-primary transition-colors">
                    Nom
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">
                  Pays
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">
                  Type
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">
                  <div className="flex items-center gap-2 cursor-pointer hover:text-text-primary transition-colors">
                    Funding
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">
                  Valuation
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">
                  Team
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">
                  Présence
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">
                  Partners
                </th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((competitor, index) => (
                <tr
                  key={competitor.id}
                  className={cn(
                    'border-b border-white/5 hover:bg-white/[0.02] transition-colors',
                    index % 2 === 0 && 'bg-bg-elevated/20'
                  )}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{competitor.flag}</span>
                      <span className="font-medium text-text-primary">
                        {competitor.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-text-secondary">
                    {competitor.country}
                  </td>
                  <td className="py-3 px-4">
                    <Badge
                      variant={getTypeBadgeVariant(competitor.type) as 'success' | 'warning' | 'purple'}
                      size="sm"
                    >
                      {competitor.type === 'direct'
                        ? 'Direct'
                        : competitor.type === 'indirect'
                        ? 'Indirect'
                        : 'Émergent'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm font-mono text-primary-light">
                      {competitor.funding}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm font-mono text-text-secondary">
                      {competitor.valuation}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm font-mono text-text-secondary">
                      {competitor.team}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={cn(
                        'text-sm font-medium',
                        competitor.presence === 'Forte' && 'text-success',
                        competitor.presence === 'Moyenne' && 'text-warning',
                        competitor.presence === 'Émergente' && 'text-purple',
                        competitor.presence === 'Faible' && 'text-text-muted'
                      )}
                    >
                      {competitor.presence}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-text-muted max-w-[200px] truncate">
                    {competitor.partners}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-bg-card rounded-lg border border-white/5 p-4 text-center">
          <p className="text-2xl font-bold text-success font-mono">
            {competitors.filter((c) => c.type === 'direct').length}
          </p>
          <p className="text-xs text-text-muted mt-1">Concurrents directs</p>
        </div>
        <div className="bg-bg-card rounded-lg border border-white/5 p-4 text-center">
          <p className="text-2xl font-bold text-warning font-mono">
            {competitors.filter((c) => c.type === 'indirect').length}
          </p>
          <p className="text-xs text-text-muted mt-1">Concurrents indirects</p>
        </div>
        <div className="bg-bg-card rounded-lg border border-white/5 p-4 text-center">
          <p className="text-2xl font-bold text-purple font-mono">
            {competitors.filter((c) => c.type === 'emerging').length}
          </p>
          <p className="text-xs text-text-muted mt-1">Émergents</p>
        </div>
        <div className="bg-bg-card rounded-lg border border-white/5 p-4 text-center">
          <p className="text-2xl font-bold text-primary-light font-mono">
            {competitors.filter((c) => c.presence === 'Forte').length}
          </p>
          <p className="text-xs text-text-muted mt-1">Présence forte</p>
        </div>
      </div>
    </div>
  );
}
