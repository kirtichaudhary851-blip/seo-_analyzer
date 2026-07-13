import { ResultCard } from '@/components/seo/ResultCard';
import { Badge } from '@/components/ui/badge';
import type { HeadingStructure } from '@/types/seo';

const HEADING_LEVELS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

interface HeadingStructureCardProps {
  structure: HeadingStructure;
}

export function HeadingStructureCard({ structure }: HeadingStructureCardProps) {
  return (
    <ResultCard title="Heading Structure">
      {HEADING_LEVELS.map((level) => {
        const items = structure[level] ?? [];
        return (
          <div key={level} className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="uppercase">
                {level}
              </Badge>
              <span className="text-muted-foreground text-xs">
                {items.length} found
              </span>
            </div>
            {items.length > 0 ? (
              <ul className="text-foreground ml-1 list-inside list-disc space-y-1 text-sm">
                {items.map((item, index) => (
                  <li key={`${level}-${index}`}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground ml-1 text-sm">
                No {level.toUpperCase()} tags found.
              </p>
            )}
          </div>
        );
      })}
    </ResultCard>
  );
}
