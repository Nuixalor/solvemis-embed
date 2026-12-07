export type ToolId =
  | 'bmi'
  | 'percentage'
  | 'compound-interest'
  | 'mortgage'
  | 'affordability'
  | 'break-even'
  | 'password-generator'
  | 'fire'
  | 'loan'
  | 'qr'
  | 'subnet'
  | 'timecard'
  | 'pace'
  | 'onerm'
  | 'grade'
  | 'heartrate'
  | 'name-katakana'
  | 'name-hangul'
  | 'budget-503020'
  | 'bills-account'
  | 'graphing-calculator'
  | 'net-salary-es'
  | 'trip-cost'
  | 'vet-dose'
  | 'tv-distance'
  | 'projector-distance';

export type ToolCategory =
  | 'health'
  | 'finance'
  | 'business'
  | 'math'
  | 'internet'
  | 'conversion'
  | 'travel'
  | 'home';

export interface SolvemisTool {
  id: ToolId;
  category: ToolCategory;
  scope: 'global' | 'regional';
  height: number;
  defaultLocale: string;
  localesCount: number;
  locales: string[];
  titles: Record<string, string>;
  pages: Record<string, string>;
  embeds: Record<string, string>;
}

export interface BuildEmbedHtmlOptions {
  id: ToolId;
  locale?: string;
  maxWidth?: number;
  height?: number;
  title?: string;
  includeCredit?: boolean;
}

export declare const SITE_URL: 'https://solvemis.com';
export declare const SITE_NAME: 'Solvemis';

export declare function getTools(): SolvemisTool[];
export declare function getTool(id: string): SolvemisTool | null;
export declare function isSupportedLocale(id: string, locale: string): boolean;
export declare function buildEmbedUrl(id: ToolId | string, locale?: string): string;
export declare function buildPageUrl(id: ToolId | string, locale?: string): string;
export declare function buildEmbedHtml(options: BuildEmbedHtmlOptions): string;
