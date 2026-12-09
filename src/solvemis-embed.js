/**
 * Zero-dependency Web Component for embedding Solvemis calculators.
 *
 * Usage:
 *   <script type="module" src="./solvemis-embed.js"></script>
 *   <solvemis-calculator tool="projector-distance" locale="en-us"></solvemis-calculator>
 */

const SITE_URL = 'https://solvemis.com';
const SITE_NAME = 'Solvemis';
const LOCALE_RE = /^[a-z]{2}-[a-z]{2}$/;

const DEFAULT_HEIGHTS = {
  bmi: 580,
  percentage: 720,
  'compound-interest': 1200,
  mortgage: 1200,
  affordability: 1200,
  'break-even': 1200,
  'password-generator': 580,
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
  'trip-cost': 1200,
  'vet-dose': 1200,
  'tv-distance': 1200,
  'projector-distance': 1200,
  'pet-calories': 1200,
  'dilution-mix': 1200,
  'couple-expenses': 1200,
  'pau-es': 1200,
  'trip-budget': 1200,
};

const DEFAULT_LOCALES = {
  'net-salary-es': 'es-es',
  'pau-es': 'es-es',
};

export class SolvemisCalculatorElement extends HTMLElement {
  static get observedAttributes() {
    return ['tool', 'locale', 'height', 'max-width', 'title'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  render() {
    const tool = (this.getAttribute('tool') || '').trim();
    if (!Object.prototype.hasOwnProperty.call(DEFAULT_HEIGHTS, tool)) {
      this.textContent = '';
      return;
    }

    const fallbackLocale = DEFAULT_LOCALES[tool] || 'en-us';
    const rawLocale = (this.getAttribute('locale') || fallbackLocale).trim().toLowerCase();
    const locale = LOCALE_RE.test(rawLocale) ? rawLocale : fallbackLocale;

    const parsedHeight = Number.parseInt(this.getAttribute('height') || '', 10);
    const height = Number.isFinite(parsedHeight) && parsedHeight > 0 ? parsedHeight : DEFAULT_HEIGHTS[tool];

    const parsedMaxWidth = Number.parseInt(this.getAttribute('max-width') || '', 10);
    const maxWidth = Number.isFinite(parsedMaxWidth) && parsedMaxWidth > 0 ? parsedMaxWidth : 720;

    const label = (this.getAttribute('title') || tool.replace(/-/g, ' ')).trim();

    const iframe = document.createElement('iframe');
    iframe.src = `${SITE_URL}/${locale}/embed/${tool}/`;
    iframe.title = `${label} · ${SITE_NAME}`;
    iframe.width = '100%';
    iframe.height = String(height);
    iframe.loading = 'lazy';
    iframe.allow = 'clipboard-write; web-share';
    iframe.style.border = '0';
    iframe.style.display = 'block';
    iframe.style.maxWidth = `${maxWidth}px`;

    this.textContent = '';
    this.appendChild(iframe);
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('solvemis-calculator')) {
  customElements.define('solvemis-calculator', SolvemisCalculatorElement);
}
