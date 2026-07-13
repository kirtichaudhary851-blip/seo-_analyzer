import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { SeoStatus } from '@/types/seo';

const STATUS_CONFIG: Record<
  SeoStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  good: {
    label: 'Good',
    className:
      'bg-success/10 text-success border-success/20 dark:bg-success/20',
    icon: CheckCircle2,
  },
  warning: {
    label: 'Needs Improvement',
    className:
      'bg-warning/10 text-warning border-warning/20 dark:bg-warning/20',
    icon: AlertTriangle,
  },
  error: {
    label: 'Poor',
    className: 'bg-destructive/10 text-destructive border-destructive/20',
    icon: XCircle,
  },
};

interface StatusBadgeProps {
  status: SeoStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={config.className}>
      <Icon data-icon="inline-start" className="size-3" />
      {config.label}
    </Badge>
  );
}
