import type { SiteContent } from './content';

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderPage(content: SiteContent): string {
  const layersHtml = content.layers
    .map(
      (layer) => `
        <article class="rounded-lg border border-line bg-white p-6">
          <div class="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-muted">
            <span>Layer ${escapeHtml(layer.number)}</span>
            <span>${escapeHtml(layer.tag)}</span>
          </div>
          <h3 class="mt-3 text-lg font-semibold text-primary">${escapeHtml(layer.title)}</h3>
          <p class="mt-2 text-sm leading-relaxed text-secondary">${escapeHtml(layer.summary)}</p>
          <ul class="mt-4 space-y-1.5 border-t border-line pt-4 text-xs leading-relaxed text-secondary">
            ${layer.details
              .map(
                (item) =>
                  `<li class="flex gap-2"><span class="text-accent" aria-hidden="true">–</span><span>${escapeHtml(item)}</span></li>`,
              )
              .join('')}
          </ul>
        </article>`,
    )
    .join('\n');

  const decksRowsHtml = content.decks
    .map(
      (deck) => `
        <tr class="border-t border-line">
          <td class="py-4 pr-4 align-top">
            <div class="font-medium text-primary">${escapeHtml(deck.title)}</div>
            <div class="mt-0.5 text-xs text-muted">${escapeHtml(deck.subtitle)}</div>
          </td>
          <td class="py-4 px-3 align-top whitespace-nowrap">
            <a class="font-mono text-xs text-accent underline underline-offset-4 hover:text-primary" href="${escapeHtml(deck.files.en)}" target="_blank" rel="noopener noreferrer">EN PDF</a>
          </td>
          <td class="py-4 px-3 align-top whitespace-nowrap">
            <a class="font-mono text-xs text-accent underline underline-offset-4 hover:text-primary" href="${escapeHtml(deck.files.ru)}" target="_blank" rel="noopener noreferrer">RU PDF</a>
          </td>
          <td class="py-4 pl-3 align-top whitespace-nowrap">
            <a class="font-mono text-xs text-accent underline underline-offset-4 hover:text-primary" href="${escapeHtml(deck.files.he)}" target="_blank" rel="noopener noreferrer">HE PDF (RTL)</a>
          </td>
        </tr>`,
    )
    .join('\n');

  const boutiqueLayersHtml = content.israelBoutique.layers
    .map(
      (layer) => `
        <article class="rounded border border-line border-t-[3px] border-t-accent bg-[#fbfaf6] p-5">
          <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span class="inline-flex items-center rounded-[2px] bg-primary px-2 py-0.5 font-semibold text-[#fbf7ec]">Layer ${escapeHtml(layer.number)}</span>
            <span>${escapeHtml(layer.tag)}</span>
          </div>
          <h3 class="mt-3 text-base font-semibold text-primary">
            ${escapeHtml(layer.title)}${
              layer.hebrewName
                ? ` <span lang="he" dir="rtl" class="font-sans text-sm font-normal text-secondary">(${escapeHtml(layer.hebrewName)})</span>`
                : ''
            }
          </h3>
          <p class="mt-1.5 text-xs leading-relaxed text-secondary">${escapeHtml(layer.summary)}</p>
        </article>`,
    )
    .join('\n');

  const guardrailsHtml = content.guardrails
    .map(
      (item) => `
        <li class="border-l-2 border-line pl-4">
          <h3 class="text-sm font-semibold text-primary">${escapeHtml(item.title)}</h3>
          <p class="mt-1 text-sm leading-relaxed text-secondary">${escapeHtml(item.description)}</p>
        </li>`,
    )
    .join('\n');

  const quickStartHtml = content.quickStart
    .map(
      (step) => `
        <li class="rounded-lg border border-line bg-surface/50 p-5">
          <div class="flex items-baseline gap-3">
            <span class="font-mono text-xs font-semibold text-accent">0${escapeHtml(step.step)}</span>
            <h3 class="text-sm font-semibold text-primary">${escapeHtml(step.title)}</h3>
          </div>
          ${
            step.command
              ? `<pre class="mt-3 overflow-x-auto rounded border border-line bg-white px-3.5 py-2.5 text-xs text-primary"><code>${escapeHtml(step.command)}</code></pre>`
              : ''
          }
          <p class="mt-2.5 text-sm leading-relaxed text-secondary">${escapeHtml(step.note)}</p>
        </li>`,
    )
    .join('\n');

  return `
  <div class="min-h-screen bg-white text-ink">
    <header class="border-b border-line">
      <div class="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <a href="/" class="text-sm font-semibold tracking-tight text-primary">
          ${escapeHtml(content.title)}
        </a>
        <nav aria-label="Primary" class="flex items-center gap-5 text-xs font-medium text-secondary">
          <a href="#architecture" class="hover:text-primary">Architecture</a>
          <a href="#presentations" class="hover:text-primary">Presentations</a>
          <a href="#israel-boutique" class="hover:text-primary">Israel Guide</a>
          <a href="#guardrails" class="hover:text-primary">Guardrails</a>
          <a href="#quick-start" class="hover:text-primary">Quick Start</a>
          <a href="${escapeHtml(content.templateRepoUrl)}" target="_blank" rel="noopener noreferrer" class="font-mono text-accent hover:text-primary">GitHub</a>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-4xl px-6">
      <section class="border-b border-line py-16 sm:py-20">
        <p class="font-mono text-xs uppercase tracking-widest text-muted">
          Public GitHub Template · MIT / CC BY 4.0 · Platform-Agnostic
        </p>
        <h1 class="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-5xl">
          ${escapeHtml(content.title)}
        </h1>
        <p class="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-secondary">
          ${escapeHtml(content.tagline)}
        </p>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          ${escapeHtml(content.intro)}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="${escapeHtml(content.templateGenerateUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-secondary"
          >
            Use This Template (Private)
          </a>
          <a
            href="${escapeHtml(content.templateRepoUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center rounded-md border border-line bg-white px-5 py-2.5 text-sm font-medium text-primary transition hover:bg-surface"
          >
            View Template Repository
          </a>
          <a
            href="#presentations"
            class="inline-flex items-center px-3 py-2.5 text-sm font-medium text-accent underline underline-offset-4 hover:text-primary"
          >
            Download PDF Decks
          </a>
        </div>

        <div class="mt-8 rounded-md border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950">
          <strong class="font-semibold">Do not fork for real legal cases.</strong>
          Forks of public GitHub repositories cannot be made private. Always click
          <em>Use This Template</em> and set your repository visibility to <strong>Private</strong>.
        </div>
      </section>

      <section id="architecture" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          Three Decoupled Layers
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          Control Plane tooling separated from live case workspaces
        </p>
        <div class="mt-8 grid gap-5 md:grid-cols-3">
          ${layersHtml}
        </div>
      </section>

      <section id="presentations" class="border-b border-line py-14">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
              Presentations (Auto-Built PDFs)
            </h2>
            <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
              Executive overview decks in English, Russian, and Hebrew (RTL)
            </p>
          </div>
          <a
            href="${escapeHtml(content.docsRepoUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-xs text-accent underline underline-offset-4 hover:text-primary"
          >
            Marp sources &amp; tokens ↗
          </a>
        </div>

        <div class="mt-6 overflow-x-auto rounded-lg border border-line bg-white px-5">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="text-xs font-mono uppercase tracking-wider text-muted">
                <th class="py-3.5 pr-4 font-medium">Deck</th>
                <th class="py-3.5 px-3 font-medium">English</th>
                <th class="py-3.5 px-3 font-medium">Russian</th>
                <th class="py-3.5 pl-3 font-medium">Hebrew</th>
              </tr>
            </thead>
            <tbody>
              ${decksRowsHtml}
            </tbody>
          </table>
        </div>
      </section>

      <section id="israel-boutique" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          ${escapeHtml(content.israelBoutique.eyebrow)}
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          ${escapeHtml(content.israelBoutique.heading)}
        </p>
        <p class="mt-3 max-w-3xl text-sm leading-relaxed text-secondary">
          ${escapeHtml(content.israelBoutique.intro)}
        </p>

        <div class="mt-7 grid gap-4 sm:grid-cols-2">
          ${boutiqueLayersHtml}
        </div>

        <div class="mt-5 rounded border border-line border-l-[3px] border-l-accent bg-[#f3efe5] px-4 py-3 text-xs leading-relaxed text-secondary">
          <strong class="font-semibold text-primary">${escapeHtml(content.israelBoutique.ethicsTitle)}</strong>
          ${escapeHtml(content.israelBoutique.ethicsSummary)}
        </div>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div class="flex flex-wrap items-center gap-4 font-mono">
            <span class="text-muted">Full 6-slide deck:</span>
            <a class="text-accent underline underline-offset-4 hover:text-primary" href="${escapeHtml(content.israelBoutique.files.en)}" target="_blank" rel="noopener noreferrer">EN PDF</a>
            <a class="text-accent underline underline-offset-4 hover:text-primary" href="${escapeHtml(content.israelBoutique.files.ru)}" target="_blank" rel="noopener noreferrer">RU PDF</a>
            <a class="text-accent underline underline-offset-4 hover:text-primary" href="${escapeHtml(content.israelBoutique.files.he)}" target="_blank" rel="noopener noreferrer">HE PDF (RTL)</a>
          </div>
          <a
            href="${escapeHtml(content.israelBoutique.videoGuideUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-accent underline underline-offset-4 hover:text-primary"
          >
            ${escapeHtml(content.israelBoutique.videoGuideLabel)}
          </a>
        </div>
      </section>

      <section id="guardrails" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          Core Guardrails
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          Verified by deterministic code, not LLM guesswork
        </p>
        <ul class="mt-8 space-y-5">
          ${guardrailsHtml}
        </ul>
      </section>

      <section id="quick-start" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          Quick Start
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          From template to private case workspace in 5 minutes
        </p>
        <ol class="mt-8 space-y-4">
          ${quickStartHtml}
        </ol>
      </section>

      <section class="py-10">
        <p class="text-xs leading-relaxed text-muted">
          <strong class="font-semibold text-secondary">Legal &amp; Ethics Notice:</strong>
          This blueprint, scripts, and presentations are provided strictly for informational and document-organization purposes and do not constitute legal advice. Every quote, date, deadline, and legal citation must be verified directly against primary court records by a human or licensed legal counsel.
        </p>
      </section>
    </main>

    <footer class="border-t border-line bg-surface/50">
      <div class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-muted">
        <p>© ${content.year} ${escapeHtml(content.author)} · Code: MIT · Presentations: CC BY 4.0</p>
        <div class="flex items-center gap-4 font-mono">
          <a href="${escapeHtml(content.templateRepoUrl)}" target="_blank" rel="noopener noreferrer" class="hover:text-primary">Template Repo</a>
          <a href="${escapeHtml(content.docsRepoUrl)}" target="_blank" rel="noopener noreferrer" class="hover:text-primary">Docs &amp; Decks Repo</a>
        </div>
      </div>
    </footer>
  </div>`;
}
