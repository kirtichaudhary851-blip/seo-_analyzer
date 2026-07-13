import { CheckCircle2 } from 'lucide-react';
import { ResultCard } from '@/components/seo/ResultCard';
import type { DuplicateHeadingsAnalysis } from '@/types/seo';

interface DuplicateHeadingsCardProps {
  duplicates: DuplicateHeadingsAnalysis;
}

export function DuplicateHeadingsCard({
  duplicates,
}: DuplicateHeadingsCardProps) {
  return (
    <ResultCard title="Duplicate Headings">
      {duplicates.hasDuplicates ? (
        <ul className="text-foreground ml-1 list-inside list-disc space-y-1 text-sm">
          {duplicates.duplicates.map((heading, index) => (
            <li key={index}>{heading}</li>
          ))}
        </ul>
      ) : (
        <div className="text-success flex items-center gap-2 text-sm">
          <CheckCircle2 className="size-4" />
          <span>No duplicate headings found.</span>
        </div>
      )}
    </ResultCard>
  );
}
