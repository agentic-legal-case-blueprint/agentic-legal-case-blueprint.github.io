# Agentic Legal Case Blueprint

🌐 **Website:** [agentic-legal-case-blueprint.github.io](https://agentic-legal-case-blueprint.github.io/)

This project has two parts:

1. **Law Firm Blueprint:** a proposed AI architecture for a small Israeli law firm. It connects Net HaMishpat, Odcanit, Nevo, and a business AI assistant through MCP, and describes the risks, the safeguards, and the order of introduction.
2. **Personal system:** [a working template](https://github.com/klimanovsky/agentic-legal-case-blueprint) for organizing your own court case, built on the same ideas and tested on a fictional case.

> [!NOTE]
> **The Law Firm Blueprint is research and a proposed design.** It is not a working integration, and it has not been tested with Odcanit. The last slide lists what has been checked in public sources and what has not.

This repository holds the slides and the website for both parts.

## Presentations

| Deck | English | Russian | Hebrew |
| :--- | :--- | :--- | :--- |
| **Law Firm Blueprint** | [EN PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/israel-legaltech-boutique-en.pdf) | [RU PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/israel-legaltech-boutique-ru.pdf) | [HE PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/israel-legaltech-boutique-he.pdf) |
| **Personal system** | [EN PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/architecture-blueprint-en.pdf) | [RU PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/architecture-blueprint-ru.pdf) | [HE PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/architecture-blueprint-he.pdf) |

The PDFs are built from the Markdown sources in `presentations/` and published with every release.

---

## Local Build & Synchronization

Build any deck locally into `dist/` (gitignored):

```bash
mkdir -p dist
npx --yes @marp-team/marp-cli \
  --theme-set presentations/tokens.css \
  --theme-set presentations/theme.css \
  --allow-local-files --pdf \
  presentations/blueprint/en.md \
  -o dist/architecture-blueprint-en.pdf
```

Run structural parity, RTL, attribution, and font verification tests:

```bash
python3 -m unittest discover -s tests -v
```

To update translations after editing `presentations/*/en.md`, follow [`.agents/skills/sync-decks/SKILL.md`](.agents/skills/sync-decks/SKILL.md).

### Static Landing Page (`site/`)

Run the landing page locally or execute the full static verification pipeline (`tsc --noEmit` + `vitest` + `vite build` + `verify:dist`):

```bash
cd site
npm install
npm run dev      # local preview
npm run check    # typecheck, unit tests, static build & dist smoke checks
```

---

## Repository Layout

```text
.
├── AGENTS.md                        # SSoT & sync-decks operating rules
├── LICENSE                          # MIT License (tooling & workflows)
├── .agents/skills/sync-decks/       # Multilingual Marp deck sync skill
├── .github/workflows/
│   ├── build-decks.yml              # Automated PDF builds & GitHub Releases
│   └── deploy-pages.yml             # Static site tests, build & GitHub Pages deploy
├── assets/social/                   # 1280x640 GitHub Social Preview / OG cards (PNG + SVG)
├── presentations/
│   ├── LICENSE.md                   # CC BY 4.0 license for slides
│   ├── tokens.css                   # Editable design tokens + local @font-face
│   ├── theme.css                    # Slide layout + Hebrew RTL/BiDi engine
│   ├── fonts/                       # Bundled Noto Sans, Noto Serif & Noto Sans Mono .woff2 (SIL OFL 1.1)
│   ├── blueprint/{en,ru,he}.md      # Personal system deck (6 slides)
│   └── israel-legaltech/{en,ru,he}.md # Law Firm Blueprint deck (7 slides)
├── site/                            # Static landing page (Vite + TypeScript + Tailwind CSS + Vitest)
└── tests/
    └── test_presentations_parity.py # Deck parity, RTL, attribution & font checks
```

---

## License

* **Tooling, workflows & scripts:** **MIT License** — see [`LICENSE`](LICENSE).
* **Presentation decks & visual assets (`presentations/`, `assets/`):** **Creative Commons Attribution 4.0 International (CC BY 4.0)** — © 2026 Leonid Klimanovsky — see [`presentations/LICENSE.md`](presentations/LICENSE.md).
* **Bundled fonts (`presentations/fonts/`):** **SIL Open Font License 1.1** — see [`presentations/fonts/OFL.txt`](presentations/fonts/OFL.txt).
