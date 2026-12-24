# AGENTS.md — Presentations & Landing Page Repository Rules

This repository hosts the public multilingual Marp presentations (`presentations/`) and the static landing page (`site/`). The main topic is the Law Firm Blueprint (`presentations/law-firm-blueprint/`), a proposed design for a small Israeli law firm. The second is the personal system, [`agentic-legal-case-template`](https://github.com/klimanovsky/agentic-legal-case-template).

## Mandatory Rules

1. **Canonical Source of Truth (`en.md`):**
   - `presentations/legal-case-template/en.md` and `presentations/law-firm-blueprint/en.md` are the **only canonical masters**.
   - Never edit structure, facts, or links solely in `ru.md` or `he.md`. Always edit `en.md` first, then run `.agents/skills/sync-decks/SKILL.md` to synchronize `ru.md` and `he.md`.
2. **Decoupled Design Tokens (`presentations/tokens.css`):**
   - Visual restyling (colors, font variables, type scale, e.g., exported from Lovable) belongs strictly in `presentations/tokens.css` and `presentations/fonts/`.
   - Do not hardcode inline colors or font families inside slide `.md` files, and keep RTL/BiDi layout rules intact in `presentations/theme.css`.
3. **Hebrew RTL & BiDi Isolation:**
   - Every `he.md` deck must declare `class: rtl` in YAML frontmatter, `<!-- _class: lead rtl -->` on Slide 1, and wrap English technical terms, paths, commands, and endpoints in backticks.
4. **Zero Built PDFs in Git:**
   - Never commit `dist/` or compiled `.pdf` files. Keep bundled `presentations/fonts/*.woff2` tracked so offline CI builds remain deterministic; distribute PDFs via GitHub Releases (`.github/workflows/build-decks.yml`).
5. **Attribution Preservation:**
   - Always preserve `© 2026 Leonid Klimanovsky`, the clickable link to `https://github.com/klimanovsky/agentic-legal-case-template`, and the `CC BY 4.0` license notice across all decks.
6. **Honest Status of the Law Firm Blueprint:**
   - Always describe it as research and a proposed design, not a working integration. Do not claim a product feature without a public source, and keep the last slide ("What Has Been Checked, and What Has Not") up to date.
7. **No Single AI Product in the Architecture:**
   - Describe the AI layer by its requirements. Name AI products only as dated examples, in vendor facts, and in sources.
