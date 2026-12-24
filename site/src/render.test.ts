import { describe, expect, it } from 'vitest';
import { SITE_CONTENT } from './content';
import { escapeHtml, renderPage } from './render';

const EXPECTED_PDF_NAMES = [
  'legal-case-template-en.pdf',
  'legal-case-template-ru.pdf',
  'legal-case-template-he.pdf',
  'law-firm-blueprint-en.pdf',
  'law-firm-blueprint-ru.pdf',
  'law-firm-blueprint-he.pdf',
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

  it('opens with the law firm blueprint and states that it is not a working integration', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toMatch(/<h1[^>]*>\s*AI Blueprint for a Small Israeli Law Firm\s*<\/h1>/);
    expect(html).toContain('This is not a working integration');
    expect(html.indexOf('id="architecture"')).toBeLessThan(html.indexOf('id="personal"'));
  });

  it('renders readable brand header title and opens only external links in a new tab', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toMatch(/<a href="\/"[^>]*>\s*Agentic Legal Case Blueprint\s*<\/a>/);
    expect(html).not.toContain('>agentic-legal-case-blueprint<');

    const anchorTags = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
    expect(anchorTags.length).toBeGreaterThanOrEqual(20);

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

  it('states the known limits of the vendor products', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toContain('מידור');
    expect(html).toContain('read-only mode');
    expect(html).toContain('may not include zero data retention');
    expect(html).toContain('untrusted data');
    expect(html).toContain('may create a rebuttable presumption');
  });

  it('does not tie the architecture to one AI product', () => {
    const architecture = JSON.stringify([SITE_CONTENT.layers, SITE_CONTENT.dataFlow]);
    expect(architecture).not.toMatch(/Claude|ChatGPT|Copilot|Gemini/);
  });

  it('puts rules before any client data in the rollout', () => {
    const titles = SITE_CONTENT.rollout.map((step) => step.title);
    expect(titles[0]).toBe('Rules');
    expect(titles.indexOf('Vendors')).toBeLessThan(
      titles.indexOf('A test case, then one real case, read-only'),
    );
  });

  it('links to the personal template and shows both licenses', () => {
    const html = renderPage(SITE_CONTENT);
    expect(html).toContain('href="https://github.com/klimanovsky/agentic-legal-case-template"');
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
