# Agentic Legal Case Blueprint

🌐 **Website:** [agentic-legal-case-blueprint.github.io](https://agentic-legal-case-blueprint.github.io/)

This project has two parts:

1. **Law Firm Blueprint:** a proposed AI architecture for a small Israeli law firm. It connects Net HaMishpat, Odcanit, Nevo, and a business AI assistant through MCP, and describes the risks, the safeguards, and the order of introduction.
2. **[Agentic Legal Case Template](https://github.com/klimanovsky/agentic-legal-case-template):** a working personal system for organizing your own court case, built on the same ideas and tested on a fictional case.

> [!NOTE]
> **The Law Firm Blueprint is research and a proposed design.** It is not a working integration, and it has not been tested with Odcanit. The last slide lists what has been checked in public sources and what has not.

This repository holds the slides and the website for both parts.

## Presentations

| Deck | English | Russian | Hebrew |
| :--- | :--- | :--- | :--- |
| **Law Firm Blueprint** | [EN PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/law-firm-blueprint-en.pdf) | [RU PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/law-firm-blueprint-ru.pdf) | [HE PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/law-firm-blueprint-he.pdf) |
| **Agentic Legal Case Template** | [EN PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/legal-case-template-en.pdf) | [RU PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/legal-case-template-ru.pdf) | [HE PDF](https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download/legal-case-template-he.pdf) |

### Sources for the Law Firm Blueprint

- [Odcanit: downloads from Net HaMishpat](https://kb.od.co.il/Article-2111)
- [Odcanit: what is new in version 2.2](https://kb.od.co.il/Article-5430)
- [Odcanit MCP FAQ](https://www.od.co.il/mcp-faq/)
- [Odcanit setup video](https://www.youtube.com/watch?v=y06eQUpCRSA)
- [Machine transcripts of hearings](https://jokopost.com/law/58704/)
- [Nevo connector review](https://ai4law.co.il/nevo-claude-connector-pilot/)
- [Claude Team seats](https://support.claude.com/en/articles/9266767)
- [Zero data retention at Anthropic](https://code.claude.com/docs/en/zero-data-retention)
- [ChatGPT Business](https://help.openai.com/en/articles/8792828)
- [Opinion AT/60/24, Sections 1–37](https://israelbar.cld.bz/ai-based-tools-for-lawyers-opinion-60-24)
- [Opinion overview: Pearl Cohen (English)](https://www.pearlcohen.com/israel-bar-association-issues-an-expanded-ethics-opinion-on-lawyers-use-of-ai/)
- [Opinion overview: ai4law (Hebrew)](https://ai4law.co.il/israel-bar-ai-ethics-opinion-60-24-update/)
- [Opinion overview: LALUM (Hebrew)](https://lalumapp.com/ethics/)

Checked in December 2026.

### How the PDFs are built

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
  presentations/legal-case-template/en.md \
  -o dist/legal-case-template-en.pdf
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
│   ├── legal-case-template/{en,ru,he}.md # Agentic Legal Case Template deck (6 slides)
│   └── law-firm-blueprint/{en,ru,he}.md  # Law Firm Blueprint deck (7 slides)
├── site/                            # Static landing page (Vite + TypeScript + Tailwind CSS + Vitest)
└── tests/
    └── test_presentations_parity.py # Deck parity, RTL, attribution & font checks
```

---

## License

* **Tooling, workflows & scripts:** **MIT License** — see [`LICENSE`](LICENSE).
* **Presentation decks & visual assets (`presentations/`, `assets/`):** **Creative Commons Attribution 4.0 International (CC BY 4.0)** — © 2026 Leonid Klimanovsky — see [`presentations/LICENSE.md`](presentations/LICENSE.md).
* **Bundled fonts (`presentations/fonts/`):** **SIL Open Font License 1.1** — see [`presentations/fonts/OFL.txt`](presentations/fonts/OFL.txt).
