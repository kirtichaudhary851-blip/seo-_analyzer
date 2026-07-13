import { ResultCard } from '@/components/seo/ResultCard';
import { StatusBadge } from '@/components/seo/StatusBadge';
import { MetricRow } from '@/components/seo/MetricRow';
import { Recommendation } from '@/components/seo/Recommendation';
import type { TitleAnalysis } from '@/types/seo';

interface TitleAnalysisCardProps {
  title: TitleAnalysis;
}

export function TitleAnalysisCard({ title }: TitleAnalysisCardProps) {
  return (
    <ResultCard
      title="Page Title Analysis"
      action={<StatusBadge status={title.status} />}
    >
      <p className="border-border bg-muted/30 text-foreground rounded-lg border p-3 text-sm">
        {title.text || 'No page title found.'}
      </p>
      <MetricRow label="Character Count" value={title.length} />
      <Recommendation text={title.recommendation} />
    </ResultCard>
  );
}
