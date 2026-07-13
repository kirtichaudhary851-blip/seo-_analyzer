import { apiClient } from '@/services/apiClient';
import { API_ENDPOINTS } from '@/constants/api';
import type { AnalyzeRequest, AnalyzeResponse } from '@/types/seo';

export async function analyzeWebsite(url: string): Promise<AnalyzeResponse> {
  const payload: AnalyzeRequest = { url };
  const { data } = await apiClient.post<AnalyzeResponse>(
    API_ENDPOINTS.analyze,
    payload
  );

  if (!data?.success || !data.report) {
    throw new Error('The server did not return a valid SEO report.');
  }

  return data;
}
