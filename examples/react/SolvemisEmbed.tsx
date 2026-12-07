import React from 'react';

export type SolvemisToolId =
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

const DEFAULT_HEIGHTS: Record<SolvemisToolId, number> = {
  bmi: 580,
  percentage: 720,
  'compound-interest': 1200,
  mortgage: 1200,
  affordability: 1200,
  'break-even': 1200,
  'password-generator': 580,
  'trip-cost': 1200,
  'vet-dose': 1200,
  fire: 1200,
  loan: 1200,
  qr: 920,
  subnet: 1040,
  timecard: 1200,
  pace: 960,
  onerm: 1200,
  grade: 940,
  heartrate: 1140,
  'name-katakana': 760,
  'name-hangul': 760,
  'budget-503020': 1200,
  'bills-account': 1200,
  'graphing-calculator': 1200,
  'net-salary-es': 1100,
  'tv-distance': 1200,
  'projector-distance': 1200,
};

export interface SolvemisEmbedProps {
  tool: SolvemisToolId;
  /** Locale code such as "en-us", "es-es", "en-gb", "de-de", "fr-fr". */
  locale?: string;
  /** iframe title for accessibility. */
  title: string;
  /** Optional link to the full Solvemis calculator page. */
  pageUrl?: string;
  height?: number;
  maxWidth?: number;
  showCredit?: boolean;
}

export function SolvemisEmbed({
  tool,
  locale,
  title,
  pageUrl,
  height,
  maxWidth = 720,
  showCredit = true,
}: SolvemisEmbedProps) {
  const resolvedLocale = locale ?? (tool === 'net-salary-es' ? 'es-es' : 'en-us');
  const src = `https://solvemis.com/${resolvedLocale}/embed/${tool}/`;
  const href = pageUrl ?? `https://solvemis.com/${resolvedLocale}/`;
  const resolvedHeight = height ?? DEFAULT_HEIGHTS[tool];

  return (
    <div>
      <iframe
        src={src}
        title={`${title} · Solvemis`}
        width="100%"
        height={resolvedHeight}
        style={{ border: 0, maxWidth: `${maxWidth}px`, display: 'block' }}
        loading="lazy"
        allow="clipboard-write; web-share"
      />
      {showCredit && (
        <p>
          {title}: <a href={href}>Solvemis</a>
        </p>
      )}
    </div>
  );
}
