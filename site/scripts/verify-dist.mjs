import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const indexPath = path.join(distDir, 'index.html');

assert.ok(fs.existsSync(indexPath), `Missing built HTML: ${indexPath}`);
assert.ok(fs.existsSync(path.join(distDir, 'og-image.png')), 'Missing dist/og-image.png');
assert.ok(fs.existsSync(path.join(distDir, 'favicon.svg')), 'Missing dist/favicon.svg');
assert.ok(fs.existsSync(path.join(distDir, 'robots.txt')), 'Missing dist/robots.txt');
assert.ok(fs.existsSync(path.join(distDir, 'sitemap.xml')), 'Missing dist/sitemap.xml');

const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf-8');
assert.ok(
  robots.includes('Sitemap: https://agentic-legal-case-blueprint.github.io/sitemap.xml'),
  'robots.txt missing sitemap URL',
);

const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf-8');
assert.ok(
  sitemap.includes('<loc>https://agentic-legal-case-blueprint.github.io/</loc>'),
  'sitemap.xml missing root URL',
);

const html = fs.readFileSync(indexPath, 'utf-8');

assert.ok(!html.includes('<!--APP_HTML-->'), 'Pre-render placeholder was not replaced');
assert.ok(html.includes('property="og:image"'), 'Missing og:image meta tag');
assert.ok(
  html.includes('https://agentic-legal-case-blueprint.github.io/og-image.png'),
  'og:image does not reference root org og-image.png URL',
);
assert.ok(
  !html.includes('klimanovsky.github.io') && !html.includes('agentic-legal-case-blueprint-docs'),
  'Found stale pre-migration URLs in built HTML',
);
assert.ok(html.includes('name="twitter:card"'), 'Missing twitter:card meta tag');
assert.ok(
  html.includes('href="https://github.com/klimanovsky/agentic-legal-case-blueprint"'),
  'Missing personal template link in built HTML',
);

const expectedPdfs = [
  'architecture-blueprint-en.pdf',
  'architecture-blueprint-ru.pdf',
  'architecture-blueprint-he.pdf',
  'israel-legaltech-boutique-en.pdf',
  'israel-legaltech-boutique-ru.pdf',
  'israel-legaltech-boutique-he.pdf',
];

for (const pdf of expectedPdfs) {
  assert.ok(
    html.includes(
      `https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/${pdf}`,
    ),
    `Missing PDF release link in dist/index.html: ${pdf}`,
  );
}

// Allow only static JSON-LD metadata scripts; forbid any executable runtime scripts.
const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.ok(scriptTags.length === 1, `Expected exactly 1 JSON-LD script block, found ${scriptTags.length}`);
assert.ok(
  /type="application\/ld\+json"/i.test(scriptTags[0][1]),
  'Static build must contain zero executable <script> tags (only application/ld+json)',
);
const parsedJsonLd = JSON.parse(scriptTags[0][2]);
assert.equal(parsedJsonLd['@context'], 'https://schema.org', 'Invalid JSON-LD @context');

// Enforce target="_blank" rel="noopener noreferrer" on all external links, never on internal links.
const anchorTags = [...html.matchAll(/<a\b[^>]*>/gi)].map((m) => m[0]);
let externalCount = 0;
let internalCount = 0;
for (const tag of anchorTags) {
  const href = tag.match(/href="([^"]+)"/i)?.[1] ?? '';
  if (/^https?:\/\//i.test(href)) {
    externalCount += 1;
    assert.ok(tag.includes('target="_blank"'), `External link missing target="_blank": ${href}`);
    assert.ok(
      tag.includes('rel="noopener noreferrer"'),
      `External link missing rel="noopener noreferrer": ${href}`,
    );
  } else {
    internalCount += 1;
    assert.ok(!tag.includes('target="_blank"'), `Internal link must not open in new tab: ${href}`);
  }
}
for (const id of ['architecture', 'risks', 'rollout', 'evidence', 'personal', 'presentations']) {
  assert.ok(html.includes(`id="${id}"`), `Missing #${id} section in built HTML`);
}
assert.ok(html.includes('This is not a working integration'), 'Missing status line in built HTML');
assert.ok(externalCount >= 14, `Expected >= 14 external links, found ${externalCount}`);
assert.ok(internalCount >= 6, `Expected >= 6 internal links, found ${internalCount}`);

const cssAssets = fs.existsSync(path.join(distDir, 'assets'))
  ? fs.readdirSync(path.join(distDir, 'assets')).filter((f) => f.endsWith('.css'))
  : [];
assert.ok(cssAssets.length >= 1, 'Expected compiled Tailwind CSS asset in dist/assets/');

console.log(
  `[verify-dist] PASS: index.html (${html.length} bytes), ${cssAssets.length} CSS bundle(s), 6 PDF links, OG + SEO (robots/sitemap/JSON-LD), ${externalCount} external (_blank) & ${internalCount} internal links, 0 executable scripts.`,
);
