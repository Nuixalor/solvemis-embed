# Solvemis Embed — Free, Ad-Free Calculators for Any Website

> Embed **26 fast, static web calculators** (finance, home theater, health & veterinary, math, business, networking & utilities) in any blog, course, docs site, or app — **free, no ads, no cookies, no API key, and zero tracking**.

[English](README.md) · [Español](README.es.md) · **[Live Embed Builder](https://nuixalor.github.io/solvemis-embed/)** · [solvemis.com](https://solvemis.com/en-us/)

---

## Why Solvemis embeds?

- **Zero ads & zero tracking:** embed routes (`/{locale}/embed/{id}/`) ship without ads, pop-ups, cookie walls, or third-party scripts.
- **Tiny static footprint:** ~6 kB of gzipped JavaScript per calculator island; zero JS outside the calculator.
- **Works everywhere:** `Content-Security-Policy: frame-ancestors *` is enabled on embed routes, so a single `<iframe>` works in plain HTML, WordPress, Ghost, Notion-like embeds, Astro, Next.js, React, Vue, or Moodle/Canvas LMS.
- **Built-in export & sharing:** every embedded calculator keeps its formulas/sources, PDF export (plus CSV where there is a table), and URL-hash sharing.
- **Multi-language & localized units:** switch `/{locale}/` (59 country/language locales such as `en-us`, `es-es`, `en-gb`, `es-mx`, `de-de`, `fr-fr`, `it-it`, `pt-br`, `ja-jp`, `ko-kr`) to automatically match currency, decimal format, and metric/imperial units.

---

## Quick start (HTML / WordPress)

Copy and paste a single `<iframe>` — no JavaScript library or account needed:

```html
<iframe
  src="https://solvemis.com/en-us/embed/projector-distance/"
  title="Projector Throw Distance &amp; Screen Size Calculator · Solvemis"
  width="100%"
  height="1200"
  style="border:0;max-width:720px"
  loading="lazy"
  allow="clipboard-write; web-share"
></iframe>
<p>
  Projector Throw Distance &amp; Screen Size Calculator:
  <a href="https://solvemis.com/en-us/projector-throw-distance-calculator/">Solvemis</a>
</p>
```

Embed URL pattern (stable, never changes):

```text
https://solvemis.com/{locale}/embed/{tool-id}/
```

---

## Available calculators (26 embeddable)

### Finance (8)

| Tool ID | Calculator | Height | Live page (EN) | Live page (ES) | Locales |
|---|---|---:|---|---|---:|
| `mortgage` | Mortgage Calculator | `1200` | [Open](https://solvemis.com/en-us/mortgage-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-hipoteca/) | 59 |
| `affordability` | How Much House Can I Afford? | `1200` | [Open](https://solvemis.com/en-us/how-much-house-can-i-afford/) | [Abrir](https://solvemis.com/es-es/que-casa-me-puedo-permitir/) | 59 |
| `loan` | Loan Calculator | `1200` | [Open](https://solvemis.com/en-us/loan-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-prestamos/) | 59 |
| `compound-interest` | Compound Interest Calculator | `1200` | [Open](https://solvemis.com/en-us/compound-interest-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-interes-compuesto/) | 59 |
| `fire` | FIRE Calculator | `1200` | [Open](https://solvemis.com/en-us/fire-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-libertad-financiera/) | 59 |
| `budget-503020` | 50/30/20 Budget Calculator | `1200` | [Open](https://solvemis.com/en-us/50-30-20-budget-calculator/) | [Abrir](https://solvemis.com/es-es/regla-50-30-20/) | 59 |
| `bills-account` | Sinking Fund Calculator | `1200` | [Open](https://solvemis.com/en-us/sinking-fund-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-gastos-anuales/) | 59 |
| `net-salary-es` | Spain Net Salary Calculator (regional: ES) | `1100` | [Open (`en-es`)](https://solvemis.com/en-es/salary-calculator-spain/) | [Abrir](https://solvemis.com/es-es/sueldo-neto-espana/) | 5 |

### Home Theater & Room Setup (2)

| Tool ID | Calculator | Height | Live page (EN) | Live page (ES) | Locales |
|---|---|---:|---|---|---:|
| `projector-distance` | Projector Throw Distance & Screen Size (table/ceiling mount, tilt & off-center lens) | `1200` | [Open](https://solvemis.com/en-us/projector-throw-distance-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-distancia-proyector/) | 2 |
| `tv-distance` | TV Size & Viewing Distance (SMPTE 30°, THX 40°, 4K ITU-R) | `1200` | [Open](https://solvemis.com/en-us/tv-viewing-distance-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-distancia-televisor/) | 2 |

### Health, Fitness & Veterinary (5)

| Tool ID | Calculator | Height | Live page (EN) | Live page (ES) | Locales |
|---|---|---:|---|---|---:|
| `vet-dose` | Dog and Cat Dosage Calculator (built with a veterinarian) | `1200` | [Open](https://solvemis.com/en-us/dog-dosage-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-dosis-perros/) | 59 |
| `bmi` | BMI Calculator | `580` | [Open](https://solvemis.com/en-us/bmi-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-imc/) | 59 |
| `pace` | Running Pace Calculator | `960` | [Open](https://solvemis.com/en-us/running-pace-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-ritmo-carrera/) | 59 |
| `onerm` | One Rep Max Calculator (1RM) | `1200` | [Open](https://solvemis.com/en-us/one-rep-max-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-1rm/) | 59 |
| `heartrate` | Heart Rate Zone Calculator | `1140` | [Open](https://solvemis.com/en-us/heart-rate-zone-calculator/) | [Abrir](https://solvemis.com/es-es/zonas-frecuencia-cardiaca/) | 59 |

### Math & Education (3)

| Tool ID | Calculator | Height | Live page (EN) | Live page (ES) | Locales |
|---|---|---:|---|---|---:|
| `graphing-calculator` | Graphing Calculator | `1200` | [Open](https://solvemis.com/en-us/graphing-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-grafica/) | 59 |
| `grade` | Final Grade Calculator | `940` | [Open](https://solvemis.com/en-us/final-grade-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-nota-final/) | 59 |
| `percentage` | Percentage Calculator | `720` | [Open](https://solvemis.com/en-us/percentage-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-porcentajes/) | 59 |

### Business & Work (2)

| Tool ID | Calculator | Height | Live page (EN) | Live page (ES) | Locales |
|---|---|---:|---|---|---:|
| `break-even` | Break-Even Point Calculator | `1200` | [Open](https://solvemis.com/en-us/break-even-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-punto-de-equilibrio/) | 59 |
| `timecard` | Time Card Calculator | `1200` | [Open](https://solvemis.com/en-us/time-card-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-horas-trabajadas/) | 59 |

### Developer, Networking & Utilities (3)

| Tool ID | Calculator | Height | Live page (EN) | Live page (ES) | Locales |
|---|---|---:|---|---|---:|
| `subnet` | Subnet Calculator (IPv4 CIDR) | `1040` | [Open](https://solvemis.com/en-us/subnet-calculator/) | [Abrir](https://solvemis.com/es-es/calculadora-subredes/) | 59 |
| `qr` | QR Code Generator | `920` | [Open](https://solvemis.com/en-us/qr-code-generator/) | [Abrir](https://solvemis.com/es-es/generador-codigo-qr/) | 59 |
| `password-generator` | Password Generator | `580` | [Open](https://solvemis.com/en-us/password-generator/) | [Abrir](https://solvemis.com/es-es/generador-de-contrasenas/) | 59 |

### Travel & Script Conversion (3)

| Tool ID | Calculator | Height | Live page (EN) | Live page (ES) | Locales |
|---|---|---:|---|---|---:|
| `trip-cost` | Road Trip Cost Calculator | `1200` | [Open](https://solvemis.com/en-us/road-trip-cost-calculator/) | [Abrir](https://solvemis.com/es-es/calcular-coste-viaje-coche/) | 59 |
| `name-katakana` | Your Name in Japanese | `760` | [Open](https://solvemis.com/en-us/my-name-in-japanese/) | [Abrir](https://solvemis.com/es-es/mi-nombre-en-japones/) | 11 |
| `name-hangul` | Your Name in Korean | `760` | [Open](https://solvemis.com/en-us/my-name-in-korean/) | [Abrir](https://solvemis.com/es-es/mi-nombre-en-coreano/) | 11 |

---

## Framework examples & helpers

This repository includes zero-dependency copy-paste files for common stacks:

- **Live interactive Embed Builder (GitHub Pages):** https://nuixalor.github.io/solvemis-embed/ (supports `?tool=projector-distance&locale=en-us` presets; source in [`docs/index.html`](docs/index.html))
- **WordPress Custom HTML snippets:** [`examples/wordpress/snippets.html`](examples/wordpress/snippets.html)
- **React / Next.js component:** [`examples/react/SolvemisEmbed.tsx`](examples/react/SolvemisEmbed.tsx)
- **Astro component (zero client JS):** [`examples/astro/SolvemisEmbed.astro`](examples/astro/SolvemisEmbed.astro)
- **Standard Web Component:** [`src/solvemis-embed.js`](src/solvemis-embed.js)
- **Node / TypeScript helper + machine-readable catalog:** [`src/index.mjs`](src/index.mjs), [`src/index.d.ts`](src/index.d.ts), [`catalog.json`](catalog.json)

### Web Component usage

```html
<script type="module" src="./src/solvemis-embed.js"></script>
<solvemis-calculator tool="mortgage" locale="en-us" max-width="720"></solvemis-calculator>
```

### Node / ESM helper usage

```js
import { buildEmbedHtml } from './src/index.mjs';

const html = buildEmbedHtml({
  id: 'vet-dose',
  locale: 'en-us',
  maxWidth: 720,
});
```

---

## Why 3 Solvemis tools are intentionally not embeddable

Solvemis hosts 29 calculators in total, and **3 of them are intentionally excluded from `<iframe>` embedding**:

1. **[Has My Password Been Leaked?](https://solvemis.com/en-us/password-leak-check/)** — Users should never be trained to type a real password into a third-party embedded iframe. It runs strictly top-level with its own strict CSP and k-anonymity check.
2. **[What Is My IP](https://solvemis.com/en-us/what-is-my-ip/)** — Queries the edge worker directly per request.
3. **[Internet Speed Test](https://solvemis.com/en-us/internet-speed-test/)** — Measures live throughput directly on the top-level page.

---

## Attribution & guidelines

- Embedding is **free for personal, educational, editorial, and commercial websites**.
- Keep the iframe visible and unmodified.
- If you include the optional attribution line below the iframe, keep the anchor text simply **`Solvemis`** (plain brand attribution, no keyword-stuffed widget links).
- Terms of use: https://solvemis.com/en-us/legal/terms/

## Running tests

```bash
npm test
```

## License

MIT — see [`LICENSE`](LICENSE).
