import { ResultCard } from '@/components/seo/ResultCard';
import { StatusBadge } from '@/components/seo/StatusBadge';
import { MetricRow } from '@/components/seo/MetricRow';
import { Recommendation } from '@/components/seo/Recommendation';
import type { MetaDescriptionAnalysis } from '@/types/seo';

interface MetaDescriptionCardProps {
  metaDescription: MetaDescriptionAnalysis;
}

export function MetaDescriptionCard({
  metaDescription,
}: MetaDescriptionCardProps) {
  return (
    <ResultCard
      title="Meta Description Analysis"
      action={<StatusBadge status={metaDescription.status} />}
    >
      <p className="border-border bg-muted/30 text-foreground rounded-lg border p-3 text-sm">
        {metaDescription.text || 'No meta description found.'}
      </p>
      <MetricRow label="Character Count" value={metaDescription.length} />
      <Recommendation text={metaDescription.recommendation} />
    </ResultCard>
  );
}
