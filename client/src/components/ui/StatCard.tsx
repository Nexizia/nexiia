import * as React from 'react';
import { cn } from '@/utils/cn';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
  animate?: boolean;
}

const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, label, value, change, changeType = 'neutral', icon, animate = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-bg-card rounded-lg border border-white/5 p-6 transition-all duration-300',
          'hover:border-primary/30 hover:shadow-glow',
          animate && 'animate-fade-in',
          className
        )}
        {...props}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-text-muted text-sm font-medium mb-2">{label}</p>
            <p className="stat-value">{value}</p>
          </div>
          {icon && (
            <div className="p-2 bg-primary/10 rounded-lg text-primary-light">
              {icon}
            </div>
          )}
        </div>
        {change && (
          <div className="flex items-center gap-1.5 mt-3">
            {changeType === 'positive' && (
              <TrendingUp className="w-4 h-4 text-success" />
            )}
            {changeType === 'negative' && (
              <TrendingDown className="w-4 h-4 text-danger" />
            )}
            {changeType === 'neutral' && (
              <Minus className="w-4 h-4 text-text-muted" />
            )}
            <span
              className={cn(
                'text-sm font-medium',
                changeType === 'positive' && 'text-success',
                changeType === 'negative' && 'text-danger',
                changeType === 'neutral' && 'text-text-muted'
              )}
            >
              {change}
            </span>
          </div>
        )}
      </div>
    );
  }
);
StatCard.displayName = 'StatCard';

export { StatCard };
