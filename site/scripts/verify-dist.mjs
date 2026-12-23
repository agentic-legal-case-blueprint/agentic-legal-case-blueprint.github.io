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
  html.includes('https://github.com/klimanovsky/agentic-legal-case-blueprint/generate'),
  'Missing template /generate link in built HTML',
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

assert.ok(
  !/<script\b/i.test(html),
  'Static build should emit zero runtime <script> tags',
);

const cssAssets = fs.existsSync(path.join(distDir, 'assets'))
  ? fs.readdirSync(path.join(distDir, 'assets')).filter((f) => f.endsWith('.css'))
  : [];
assert.ok(cssAssets.length >= 1, 'Expected compiled Tailwind CSS asset in dist/assets/');

console.log(
  `[verify-dist] PASS: index.html (${html.length} bytes), ${cssAssets.length} CSS bundle(s), 6 PDF links, OG tags, 0 runtime <script> tags.`,
);
