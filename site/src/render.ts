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
          <h3 class="mt-3 text-lg font-semibold text-primary">${escapeHtml(layer.title)}${
            layer.hebrewName
              ? ` <span lang="he" dir="rtl" class="text-base font-normal text-secondary">(${escapeHtml(layer.hebrewName)})</span>`
              : ''
          }</h3>
          <p class="mt-2 text-sm leading-relaxed text-secondary">${escapeHtml(layer.summary)}</p>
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

  const risksHtml = content.risks
    .map(
      (item) => `
        <li class="border-l-2 border-line pl-4">
          <h3 class="text-sm font-semibold text-primary">${escapeHtml(item.risk)}</h3>
          <p class="mt-1 text-sm leading-relaxed text-secondary">${escapeHtml(item.safeguard)}</p>
        </li>`,
    )
    .join('\n');

  const rolloutHtml = content.rollout
    .map(
      (step, index) => `
        <li class="rounded-lg border border-line bg-surface/50 p-5">
          <div class="flex items-center gap-3">
            <span class="font-mono text-xs font-semibold text-accent">${index + 1}</span>
            <h3 class="text-sm font-semibold text-primary">${escapeHtml(step.title)}</h3>
          </div>
          <p class="mt-2.5 text-sm leading-relaxed text-secondary">${escapeHtml(step.note)}</p>
        </li>`,
    )
    .join('\n');

  const bullets = (items: readonly string[]): string =>
    items
      .map(
        (item) =>
          `<li class="flex gap-2"><span class="text-accent" aria-hidden="true">–</span><span>${escapeHtml(item)}</span></li>`,
      )
      .join('');

  const sourcesHtml = content.sources
    .map(
      (source) =>
        `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer" class="text-accent underline underline-offset-4 hover:text-primary">${escapeHtml(source.label)}</a>`,
    )
    .join('\n            ');

  return `
  <div class="min-h-screen bg-white text-ink">
    <header class="border-b border-line">
      <div class="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <a href="/" class="text-sm font-semibold tracking-tight text-primary">
          ${escapeHtml(content.projectName)}
        </a>
        <nav aria-label="Primary" class="flex items-center gap-5 text-xs font-medium text-secondary">
          <a href="#architecture" class="hover:text-primary">Law Firm Blueprint</a>
          <a href="#personal" class="hover:text-primary">Personal Template</a>
          <a href="#presentations" class="hover:text-primary">Presentations</a>
          <a href="${escapeHtml(content.docsRepoUrl)}" target="_blank" rel="noopener noreferrer" class="font-mono text-accent hover:text-primary">GitHub</a>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-4xl px-6">
      <section class="border-b border-line py-16 sm:py-20">
        <p class="font-mono text-xs uppercase tracking-widest text-muted">
          Law Firm Blueprint
        </p>
        <h1 class="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-5xl">
          ${escapeHtml(content.heading)}
        </h1>
        <p class="mt-4 max-w-2xl text-sm leading-relaxed text-secondary">
          ${escapeHtml(content.intro)}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#architecture"
            class="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-secondary"
          >
            Read the Blueprint
          </a>
          <a
            href="#presentations"
            class="inline-flex items-center rounded-md border border-line bg-white px-5 py-2.5 text-sm font-medium text-primary transition hover:bg-surface"
          >
            Download the PDF
          </a>
        </div>

        <div class="mt-8 rounded-md border border-line px-4 py-3 text-sm leading-relaxed">
          <strong class="font-semibold">Status:</strong>
          ${escapeHtml(content.status)}
        </div>
      </section>

      <section id="architecture" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          Architecture
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          Four layers, with a lawyer at the end
        </p>
        <div class="mt-8 grid gap-5 sm:grid-cols-2">
          ${layersHtml}
        </div>
        <p class="mt-6 max-w-3xl text-sm leading-relaxed text-secondary">
          ${escapeHtml(content.dataFlow)}
        </p>
      </section>

      <section id="risks" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          Risks and Safeguards
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          What can go wrong, and what to do about it
        </p>
        <ul class="mt-8 space-y-5">
          ${risksHtml}
        </ul>
        <div class="mt-8 rounded border border-line border-l-[3px] border-l-accent bg-[#f3efe5] px-4 py-3 text-sm leading-relaxed text-secondary">
          <strong class="font-semibold text-primary">${escapeHtml(content.ethicsTitle)}</strong>
          ${escapeHtml(content.ethicsSummary)}
        </div>
      </section>

      <section id="rollout" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          Rollout
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          Rules first, client data later
        </p>
        <p class="mt-3 max-w-3xl text-sm leading-relaxed text-secondary">
          ${escapeHtml(content.tools)}
        </p>
        <h3 class="mt-6 text-sm font-semibold text-primary">What the AI assistant must offer</h3>
        <ul class="mt-3 space-y-2 text-sm leading-relaxed text-secondary">
          ${bullets(content.assistantRequirements)}
        </ul>
        <p class="mt-3 text-xs leading-relaxed text-muted">${escapeHtml(content.assistantExamples)}</p>
        <ol class="mt-8 grid gap-4 sm:grid-cols-2">
          ${rolloutHtml}
        </ol>
      </section>

      <section id="evidence" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          Evidence
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          What has been checked, and what has not
        </p>
        <div class="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 class="text-sm font-semibold text-primary">Checked in public sources, December 2026</h3>
            <ul class="mt-3 space-y-2 text-sm leading-relaxed text-secondary">
              ${bullets(content.checked)}
            </ul>
          </div>
          <div>
            <h3 class="text-sm font-semibold text-primary">Not checked</h3>
            <ul class="mt-3 space-y-2 text-sm leading-relaxed text-secondary">
              ${bullets(content.notChecked)}
            </ul>
          </div>
        </div>
        <div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span class="text-muted">Sources:</span>
            ${sourcesHtml}
        </div>
      </section>

      <section id="personal" class="border-b border-line py-14">
        <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
          Agentic Legal Case Template
        </h2>
        <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
          How I built this for myself
        </p>
        <p class="mt-3 max-w-3xl text-sm leading-relaxed text-secondary">
          ${escapeHtml(content.personalIntro)}
        </p>
        <ul class="mt-5 space-y-2 text-sm leading-relaxed text-secondary">
          ${bullets(content.personalLayers)}
        </ul>
        <a
          href="${escapeHtml(content.templateRepoUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-7 inline-flex items-center rounded-md border border-line bg-white px-5 py-2.5 text-sm font-medium text-primary transition hover:bg-surface"
        >
          Open the Template on GitHub
        </a>
      </section>

      <section id="presentations" class="border-b border-line py-14">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 class="text-xs font-mono font-semibold uppercase tracking-widest text-muted">
              Presentations
            </h2>
            <p class="mt-2 text-2xl font-bold tracking-tight text-primary">
              Slides in English, Russian, and Hebrew
            </p>
          </div>
          <a
            href="${escapeHtml(content.docsRepoUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-xs text-accent underline underline-offset-4 hover:text-primary"
          >
            Slide sources ↗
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

      <section class="py-10">
        <p class="text-xs leading-relaxed text-muted">
          <strong class="font-semibold text-secondary">Notice:</strong>
          This is an independent project for information only. It is not legal or ethics advice and is not affiliated with the vendors named here. Read the ethics opinion and the vendors’ terms yourself before relying on this design.
        </p>
      </section>
    </main>

    <footer class="border-t border-line bg-surface/50">
      <div class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-muted">
        <p>© ${content.year} ${escapeHtml(content.author)} · Code: MIT · Presentations: CC BY 4.0</p>
        <div class="flex items-center gap-4 font-mono">
          <a href="${escapeHtml(content.templateRepoUrl)}" target="_blank" rel="noopener noreferrer" class="hover:text-primary">Case Template</a>
          <a href="${escapeHtml(content.docsRepoUrl)}" target="_blank" rel="noopener noreferrer" class="hover:text-primary">Site and Slides</a>
        </div>
      </div>
    </footer>
  </div>`;
}
