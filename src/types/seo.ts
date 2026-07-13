export type SeoStatus = 'good' | 'warning' | 'error';

export interface TitleAnalysis {
  text: string;
  length: number;
  status: SeoStatus;
  recommendation: string;
}

export interface MetaDescriptionAnalysis {
  text: string;
  length: number;
  status: SeoStatus;
  recommendation: string;
}

export interface HeadingStructure {
  h1: string[];
  h2: string[];
  h3: string[];
  h4: string[];
  h5: string[];
  h6: string[];
}

export interface DuplicateHeadingsAnalysis {
  hasDuplicates: boolean;
  duplicates: string[];
}

export interface HeadingHierarchyAnalysis {
  isValid: boolean;
  recommendation: string;
}

export interface HeadingsAnalysis {
  structure: HeadingStructure;
  duplicates: DuplicateHeadingsAnalysis;
  hierarchy: HeadingHierarchyAnalysis;
}

export interface ImageAnalysis {
  total: number;
  missingAlt: number;
  optimized: number;
  missingAltImages: string[];
}

export interface LinkAnalysis {
  internal: number;
  external: number;
  internalRatio?: number;
  externalRatio?: number;
}

export interface SeoReport {
  title: TitleAnalysis;
  metaDescription: MetaDescriptionAnalysis;
  headings: HeadingsAnalysis;
  images?: ImageAnalysis;
  links?: LinkAnalysis;
}

export interface AnalyzeRequest {
  url: string;
}

export interface AnalyzeResponse {
  success: boolean;
  report: SeoReport;
}
