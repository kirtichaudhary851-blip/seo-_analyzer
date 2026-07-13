import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoaderProps {
  label?: string;
  className?: string;
}

export function Loader({ label, className }: LoaderProps) {
  return (
    <div
      role="status"
      className={cn(
        'text-muted-foreground flex items-center justify-center gap-2',
        className
      )}
    >
      <Loader2 className="size-5 animate-spin" />
      {label && <span className="text-sm font-medium">{label}</span>}
    </div>
  );
}
