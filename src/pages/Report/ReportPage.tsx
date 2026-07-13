import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/button';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TitleAnalysisCard } from '@/components/seo/TitleAnalysisCard';
import { MetaDescriptionCard } from '@/components/seo/MetaDescriptionCard';
import { HeadingStructureCard } from '@/components/seo/HeadingStructureCard';
import { DuplicateHeadingsCard } from '@/components/seo/DuplicateHeadingsCard';
import { HeadingHierarchyCard } from '@/components/seo/HeadingHierarchyCard';
import { ROUTES } from '@/constants/routes';
import type { SeoReport } from '@/types/seo';

interface ReportLocationState {
  report: SeoReport;
  url: string;
}

export function ReportPage() {
  const location = useLocation();
  const state = location.state as ReportLocationState | null;

  if (!state?.report) {
    return (
      <Container className="space-y-4">
        <ErrorMessage
          title="No report to display"
          message="We couldn't find an SEO report. Please analyze a website first."
        />
        <Button
          render={<Link to={ROUTES.home} />}
          nativeButton={false}
          variant="outline"
        >
          <ArrowLeft data-icon="inline-start" className="size-4" />
          Back to Home
        </Button>
      </Container>
    );
  }

  const { report, url } = state;

  return (
    <Container className="space-y-8">
      <div className="space-y-3">
        <Button
          render={<Link to={ROUTES.home} />}
          nativeButton={false}
          variant="ghost"
          size="sm"
          className="-ml-2"
        >
          <ArrowLeft data-icon="inline-start" className="size-4" />
          Analyze another site
        </Button>
        <SectionHeading title="SEO Audit Report" description={url} />
      </div>

      <div className="grid gap-6">
        <TitleAnalysisCard title={report.title} />
        <MetaDescriptionCard metaDescription={report.metaDescription} />
        <HeadingStructureCard structure={report.headings.structure} />
        <DuplicateHeadingsCard duplicates={report.headings.duplicates} />
        <HeadingHierarchyCard hierarchy={report.headings.hierarchy} />
      </div>
    </Container>
  );
}
