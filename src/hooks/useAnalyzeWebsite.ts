import { useState, useCallback } from 'react';
import { analyzeWebsite } from '@/services/seoService';
import { getErrorMessage } from '@/utils/errors';
import type { SeoReport } from '@/types/seo';

interface UseAnalyzeWebsiteResult {
  report: SeoReport | null;
  isLoading: boolean;
  error: string | null;
  analyze: (url: string) => Promise<SeoReport | null>;
}

export function useAnalyzeWebsite(): UseAnalyzeWebsiteResult {
  const [report, setReport] = useState<SeoReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(async (url: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await analyzeWebsite(url);
      setReport(response.report);
      return response.report;
    } catch (err) {
      setError(getErrorMessage(err));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { report, isLoading, error, analyze };
}
