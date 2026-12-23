import { describe, expect, it } from 'vitest';
import { SITE_CONTENT } from './content';
import { escapeHtml, renderPage } from './render';

const EXPECTED_PDF_NAMES = [
  'architecture-blueprint-en.pdf',
  'architecture-blueprint-ru.pdf',
  'architecture-blueprint-he.pdf',
  'israel-legaltech-boutique-en.pdf',
  'israel-legaltech-boutique-ru.pdf',
  'israel-legaltech-boutique-he.pdf',
];

describe('static landing page content & renderer', () => {
  it('escapes HTML special characters safely', () => {
    expect(escapeHtml('<script>"x" & \'y\'</script>')).toBe(
      '&lt;script&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/script&gt;',
    );
  });

  it('links all 6 PDF decks to the docs repository latest release', () => {
    const html = renderPage(SITE_CONTENT);
    for (const filename of EXPECTED_PDF_NAMES) {
      const expectedUrl = `https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/${filename}`;
      expect(html).toContain(`href="${expectedUrl}"`);
    }
  });

  it('includes private template generate CTA and do-not-fork warning', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toContain(
      'href="https://github.com/klimanovsky/agentic-legal-case-blueprint/generate"',
    );
    expect(html).toContain('Do not fork for real legal cases.');
  });

  it('renders readable brand header title and opens only external links in a new tab', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toMatch(/<a href="\/"[^>]*>\s*Agentic Legal Case Blueprint\s*<\/a>/);
    expect(html).not.toContain('>agentic-legal-case-blueprint<');

    const anchorTags = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
    expect(anchorTags.length).toBeGreaterThanOrEqual(23);

    for (const tag of anchorTags) {
      const hrefMatch = tag.match(/href="([^"]+)"/);
      expect(hrefMatch).not.toBeNull();
      const href = hrefMatch![1];

      if (href.startsWith('http://') || href.startsWith('https://')) {
        expect(tag, `External link ${href} must open in new tab`).toContain('target="_blank"');
        expect(tag, `External link ${href} must set noopener noreferrer`).toContain(
          'rel="noopener noreferrer"',
        );
      } else {
        expect(tag, `Internal link ${href} must stay in same tab`).not.toContain('target="_blank"');
      }
    }
  });

  it('renders the Israel LegalTech Boutique companion section with 4 layers, AT/60/24, and Odcanit MCP video link', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toContain('id="israel-boutique"');
    expect(html).toContain('href="#israel-boutique"');
    expect(html).toContain('Net HaMishpat');
    expect(html).toContain('Odcanit / Techdin One');
    expect(html).toContain('Nevo / Techdin Legal');
    expect(html).toContain('AT/60/24');
    expect(html).toContain('https://www.youtube.com/watch?v=y06eQUpCRSA');
  });

  it('reflects multi-case cases/<slug>/ architecture, guardrails, and dual licensing', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toContain('cases/&lt;slug&gt;/');
    expect(html).toContain('verify_repo.py');
    expect(html).toContain('check_deadlines.py');
    expect(html).toContain('© 2026 Leonid Klimanovsky');
    expect(html).toContain('Code: MIT · Presentations: CC BY 4.0');
  });

  it('renders semantic sections without client-side scripts or dark-mode toggles', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toContain('<main');
    expect(html).toContain('<footer');
    expect(html).not.toContain('<script');
    expect(html).not.toContain('dark:');
  });
});
