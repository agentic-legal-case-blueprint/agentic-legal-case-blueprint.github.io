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
