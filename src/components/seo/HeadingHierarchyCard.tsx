import { ResultCard } from '@/components/seo/ResultCard';
import { Badge } from '@/components/ui/badge';
import { Recommendation } from '@/components/seo/Recommendation';
import type { HeadingHierarchyAnalysis } from '@/types/seo';

interface HeadingHierarchyCardProps {
  hierarchy: HeadingHierarchyAnalysis;
}

export function HeadingHierarchyCard({ hierarchy }: HeadingHierarchyCardProps) {
  return (
    <ResultCard
      title="Heading Hierarchy Validation"
      action={
        <Badge
          variant="outline"
          className={
            hierarchy.isValid
              ? 'border-success/20 bg-success/10 text-success'
              : 'border-destructive/20 bg-destructive/10 text-destructive'
          }
        >
          {hierarchy.isValid ? 'Valid' : 'Invalid'}
        </Badge>
      }
    >
      <Recommendation text={hierarchy.recommendation} />
    </ResultCard>
  );
}
