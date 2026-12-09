import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  SITE_NAME,
  SITE_URL,
  getTools,
  getTool,
  isSupportedLocale,
  buildEmbedUrl,
  buildPageUrl,
  buildEmbedHtml,
} from '../src/index.mjs';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const CATALOG = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog.json'), 'utf8'));

test('catalog exposes all embeddable calculators with valid metadata', () => {
  const tools = getTools();
  assert.equal(tools.length, CATALOG.embeddableCount);
  assert.ok(tools.length >= 26, `Expected at least 26 tools, got ${tools.length}`);

  for (const tool of tools) {
    assert.match(tool.id, /^[a-z0-9-]+$/);
    assert.ok(tool.height >= 400 && tool.height <= 1200, `Unexpected height for ${tool.id}: ${tool.height}`);
    assert.ok(tool.locales.length > 0, `No locales for ${tool.id}`);
    assert.ok(tool.locales.includes(tool.defaultLocale), `Default locale missing for ${tool.id}`);

    const embedUrl = buildEmbedUrl(tool.id);
    assert.equal(embedUrl, `${SITE_URL}/${tool.defaultLocale}/embed/${tool.id}/`);

    const pageUrl = buildPageUrl(tool.id);
    assert.ok(pageUrl.startsWith(`${SITE_URL}/`), `Invalid page URL for ${tool.id}: ${pageUrl}`);
  }
});

test('buildEmbedHtml generates clean iframe and branded attribution without keyword stuffing', () => {
  const html = buildEmbedHtml({ id: 'projector-distance', locale: 'en-us' });
  assert.ok(html.includes('src="https://solvemis.com/en-us/embed/projector-distance/"'));
  assert.ok(html.includes('height="1200"'));
  assert.ok(html.includes('max-width:720px'));
  assert.ok(html.includes('loading="lazy"'));
  assert.ok(html.includes('allow="clipboard-write; web-share"'));
  assert.ok(
    html.includes(
      '<a href="https://solvemis.com/en-us/projector-throw-distance-calculator/">Solvemis</a>'
    )
  );
});

test('regional and limited-locale tools validate supported locales', () => {
  assert.equal(isSupportedLocale('net-salary-es', 'es-es'), true);
  assert.equal(isSupportedLocale('net-salary-es', 'en-us'), false);
  assert.equal(buildEmbedUrl('net-salary-es'), 'https://solvemis.com/es-es/embed/net-salary-es/');

  assert.throws(() => buildEmbedUrl('net-salary-es', 'en-us'), /not available/);
  assert.throws(() => buildEmbedUrl('unknown-tool'), /Unknown Solvemis/);
  assert.throws(() => buildEmbedUrl('mortgage', '../evil'), /not available/);
  assert.equal(getTool('nonexistent'), null);
});

test('HTML escaping prevents injection in custom titles', () => {
  const html = buildEmbedHtml({
    id: 'bmi',
    locale: 'en-us',
    title: 'BMI "Test" <script>alert(1)</script>',
  });
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes(`· ${SITE_NAME}"`));
});

test('GitHub Pages docs/index.html covers every tool, parses cleanly, and ships synced Web Component', () => {
  const html = fs.readFileSync(path.join(ROOT, 'docs', 'index.html'), 'utf8');
  assert.ok(!html.includes('raw.githubusercontent.com'), 'Must serve module JS from Pages, not raw.githubusercontent.com');

  const scriptOpen = html.match(/<script>/g) || [];
  const scriptClose = html.match(/<\/script>/g) || [];
  assert.equal(scriptOpen.length, 1, 'Expected exactly one inline <script> opening tag');
  assert.equal(scriptClose.length, 1, 'Expected exactly one </script> closing tag (escape nested ones as <\\/script>)');
  const scriptBody = html.slice(html.indexOf('<script>') + '<script>'.length, html.indexOf('</script>'));
  assert.doesNotThrow(() => new Function(scriptBody), 'Inline builder script must parse cleanly');

  for (const tool of getTools()) {
    assert.ok(html.includes(`id: '${tool.id}'`), `Missing ${tool.id} in docs/index.html`);
    assert.ok(html.includes(`${tool.category}:`), `Missing category ${tool.category} label in docs/index.html`);
  }
  const srcWc = fs.readFileSync(path.join(ROOT, 'src', 'solvemis-embed.js'), 'utf8');
  const docsWc = fs.readFileSync(path.join(ROOT, 'docs', 'solvemis-embed.js'), 'utf8');
  assert.equal(docsWc, srcWc, 'docs/solvemis-embed.js must match src/solvemis-embed.js');
  for (const tool of getTools()) {
    assert.ok(srcWc.includes(tool.id), `Missing ${tool.id} in solvemis-embed.js`);
  }
});

test('repository contains zero internal legacy brand strings', () => {
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else files.push(full);
    }
  }
  walk(ROOT);

  const forbidden = ['micro' + 'calc'];
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8').toLowerCase();
    for (const term of forbidden) {
      assert.ok(!content.includes(term), `Forbidden legacy string found in ${file}`);
    }
  }
});
