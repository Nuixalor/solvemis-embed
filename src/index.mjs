import { readFileSync } from 'node:fs';

export const SITE_URL = 'https://solvemis.com';
export const SITE_NAME = 'Solvemis';

const catalogData = JSON.parse(
  readFileSync(new URL('../catalog.json', import.meta.url), 'utf8')
);

const toolsById = new Map(catalogData.tools.map((tool) => [tool.id, tool]));

const LOCALE_RE = /^[a-z]{2}-[a-z]{2}$/;
const ESCAPES = {
  '&': '&amp;',
  '"': '&quot;',
  '<': '&lt;',
  '>': '&gt;',
};

function escapeHtml(text) {
  return String(text).replace(/[&"<>]/g, (c) => ESCAPES[c]);
}

/**
 * Return the full list of embeddable Solvemis calculators.
 */
export function getTools() {
  return catalogData.tools;
}

/**
 * Look up a single embeddable calculator by its stable tool ID.
 */
export function getTool(id) {
  return toolsById.get(id) ?? null;
}

/**
 * Check whether a tool ID supports a given locale code (e.g. "en-us", "es-es").
 */
export function isSupportedLocale(id, locale) {
  const tool = toolsById.get(id);
  if (!tool || !LOCALE_RE.test(locale)) return false;
  return tool.locales.includes(locale);
}

/**
 * Build the stable iframe embed URL: https://solvemis.com/{locale}/embed/{id}/
 */
export function buildEmbedUrl(id, locale) {
  const tool = toolsById.get(id);
  if (!tool) {
    throw new Error(`Unknown Solvemis embed tool ID: "${id}"`);
  }
  const targetLocale = locale ?? tool.defaultLocale;
  if (!LOCALE_RE.test(targetLocale) || !tool.locales.includes(targetLocale)) {
    throw new Error(
      `Locale "${targetLocale}" is not available for tool "${id}". Available: ${tool.locales.join(', ')}`
    );
  }
  return `${SITE_URL}/${targetLocale}/embed/${tool.id}/`;
}

/**
 * Build the canonical Solvemis page URL for a tool (falls back to the locale hub
 * if the locale's localized slug is not bundled in catalog.json).
 */
export function buildPageUrl(id, locale) {
  const tool = toolsById.get(id);
  if (!tool) {
    throw new Error(`Unknown Solvemis embed tool ID: "${id}"`);
  }
  const targetLocale = locale ?? tool.defaultLocale;
  if (!LOCALE_RE.test(targetLocale) || !tool.locales.includes(targetLocale)) {
    throw new Error(`Locale "${targetLocale}" is not available for tool "${id}"`);
  }
  return tool.pages[targetLocale] ?? `${SITE_URL}/${targetLocale}/`;
}

/**
 * Generate a clean, ad-free HTML iframe + branded attribution snippet.
 */
export function buildEmbedHtml({
  id,
  locale,
  maxWidth = 720,
  height,
  title,
  includeCredit = true,
}) {
  const tool = toolsById.get(id);
  if (!tool) {
    throw new Error(`Unknown Solvemis embed tool ID: "${id}"`);
  }
  const targetLocale = locale ?? tool.defaultLocale;
  const src = buildEmbedUrl(id, targetLocale);
  const href = buildPageUrl(id, targetLocale);
  const resolvedHeight = Number.isFinite(height) && height > 0 ? Math.round(height) : tool.height;
  const resolvedMaxWidth = Number.isFinite(maxWidth) && maxWidth > 0 ? Math.round(maxWidth) : 720;
  const resolvedTitle =
    title ??
    tool.titles[targetLocale] ??
    tool.titles[tool.defaultLocale] ??
    Object.values(tool.titles)[0] ??
    tool.id;

  const safeTitle = escapeHtml(resolvedTitle);
  const iframe =
    `<iframe src="${escapeHtml(src)}" title="${safeTitle} · ${SITE_NAME}" ` +
    `width="100%" height="${resolvedHeight}" ` +
    `style="border:0;max-width:${resolvedMaxWidth}px" loading="lazy" ` +
    `allow="clipboard-write; web-share"></iframe>`;

  if (!includeCredit) return iframe;

  const credit = `<p>${safeTitle}: <a href="${escapeHtml(href)}">${SITE_NAME}</a></p>`;
  return `${iframe}\n${credit}`;
}
