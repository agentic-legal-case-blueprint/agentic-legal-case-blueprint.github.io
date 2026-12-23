# Bundled Open-Source Presentation Fonts

This directory stores self-contained `.woff2` font files so Marp renders identical PDFs locally and in GitHub Actions with **zero external CDN dependencies** and full support for **English (Latin), Russian (Cyrillic), and Hebrew (RTL)**.

## Bundled Default Set (SIL OFL 1.1)
- **Headings (`--font-heading`):** `Noto Serif` (Latin + Cyrillic) paired with `Noto Serif Hebrew` (Hebrew) — SemiBold (600), Bold (700).
- **Body (`--font-body`, `--font-hebrew`):** `Noto Sans` (Latin + Cyrillic) paired with `Noto Sans Hebrew` (Hebrew) — Regular (400), SemiBold (600), Bold (700), Italic (400).
- **Code & ASCII Diagrams (`--font-mono`):** `Noto Sans Mono` (Latin + Cyrillic + Box-Drawing characters) — Regular (400), Bold (700).

## Swapping Fonts After a Redesign
If you select another open-source 3-language font family (e.g., **Rubik**, **Open Sans**, or **IBM Plex Sans + IBM Plex Sans Hebrew + IBM Plex Mono**):
1. Place its `.woff2` files (Variable font or weights `400`, `600`, `700`) in this folder along with its license (`OFL.txt`).
2. Update the `@font-face` rules and `--font-heading` / `--font-body` / `--font-hebrew` / `--font-mono` variables in `presentations/tokens.css`.
3. Keep relative URLs prefixed with `../fonts/` (Marp resolves theme URLs relative to `presentations/<deck>/*.md`).
