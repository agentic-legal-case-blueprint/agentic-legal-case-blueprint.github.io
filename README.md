# Agentic Legal Case Blueprint — Presentations & Docs Site

Companion public repository hosting the multilingual **Marp presentation decks** (`EN` / `RU` / `HE` RTL) and the static landing page (`site/`, deployed via GitHub Pages) for the main template repository:

👉 **Live Landing Page:** [agentic-legal-case-blueprint.github.io](https://agentic-legal-case-blueprint.github.io/)
👉 **Main Template Repository:** [klimanovsky/agentic-legal-case-blueprint](https://github.com/klimanovsky/agentic-legal-case-blueprint)

Separating presentations and site assets into this companion repository keeps the main GitHub Template free of files a real case does not need.

---

## Presentations (Auto-Built PDFs)

All 6 PDFs are compiled from canonical English Markdown sources (`presentations/*/en.md`) using decoupled design tokens (`presentations/tokens.css` + `presentations/theme.css`) and bundled offline `.woff2` fonts, then published automatically to GitHub Releases on every version tag:

| Deck | English | Russian | Hebrew (RTL) |
| :--- | :--- | :--- | :--- |
| **Architecture Blueprint** | [architecture-blueprint-en.pdf](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/architecture-blueprint-en.pdf) | [architecture-blueprint-ru.pdf](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/architecture-blueprint-ru.pdf) | [architecture-blueprint-he.pdf](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/architecture-blueprint-he.pdf) |
| **Israel LegalTech Boutique** | [israel-legaltech-boutique-en.pdf](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/israel-legaltech-boutique-en.pdf) | [israel-legaltech-boutique-ru.pdf](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/israel-legaltech-boutique-ru.pdf) | [israel-legaltech-boutique-he.pdf](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/israel-legaltech-boutique-he.pdf) |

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
│   ├── blueprint/{en,ru,he}.md      # Architecture Blueprint deck (6 slides)
│   └── israel-legaltech/{en,ru,he}.md # Israeli Boutique LegalTech deck (6 slides)
├── site/                            # Static landing page (Vite + TypeScript + Tailwind CSS + Vitest)
└── tests/
    └── test_presentations_parity.py # Deck parity, RTL, attribution & font checks
```

---

## License

* **Tooling, workflows & scripts:** **MIT License** — see [`LICENSE`](LICENSE).
* **Presentation decks & visual assets (`presentations/`, `assets/`):** **Creative Commons Attribution 4.0 International (CC BY 4.0)** — © 2026 Leonid Klimanovsky — see [`presentations/LICENSE.md`](presentations/LICENSE.md).
* **Bundled fonts (`presentations/fonts/`):** **SIL Open Font License 1.1** — see [`presentations/fonts/OFL.txt`](presentations/fonts/OFL.txt).
