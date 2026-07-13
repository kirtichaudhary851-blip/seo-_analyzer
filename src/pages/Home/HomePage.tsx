import { useNavigate } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { UrlForm } from '@/pages/Home/components/UrlForm';
import { useAnalyzeWebsite } from '@/hooks/useAnalyzeWebsite';
import { ROUTES } from '@/constants/routes';

export function HomePage() {
  const navigate = useNavigate();
  const { isLoading, error, analyze } = useAnalyzeWebsite();

  const handleSubmit = async (url: string) => {
    const report = await analyze(url);
    if (report) {
      navigate(ROUTES.report, { state: { report, url } });
    }
  };

  return (
    <Container className="flex flex-col items-center gap-8 text-center">
      <div className="space-y-3">
        <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
          Free On-Page SEO Analyzer
        </h1>
        <p className="text-muted-foreground mx-auto max-w-xl">
          Enter a website URL to audit its page title, meta description, and
          heading structure in seconds.
        </p>
      </div>

      <UrlForm isSubmitting={isLoading} onSubmit={handleSubmit} />

      {error && (
        <div className="w-full text-left">
          <ErrorMessage title="Analysis failed" message={error} />
        </div>
      )}
    </Container>
  );
}
