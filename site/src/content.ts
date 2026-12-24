export interface ArchitectureLayer {
  readonly number: string;
  readonly tag: string;
  readonly title: string;
  readonly summary: string;
  readonly details: readonly string[];
}

export interface DeckDownload {
  readonly title: string;
  readonly subtitle: string;
  readonly files: {
    readonly en: string;
    readonly ru: string;
    readonly he: string;
  };
}

export interface GuardrailItem {
  readonly title: string;
  readonly description: string;
}

export interface QuickStartStep {
  readonly step: string;
  readonly title: string;
  readonly command?: string;
  readonly note: string;
}

export interface BoutiqueLayer {
  readonly number: string;
  readonly tag: string;
  readonly title: string;
  readonly hebrewName?: string;
  readonly summary: string;
}

export interface IsraelBoutiqueGuide {
  readonly eyebrow: string;
  readonly heading: string;
  readonly intro: string;
  readonly layers: readonly BoutiqueLayer[];
  readonly ethicsTitle: string;
  readonly ethicsSummary: string;
  readonly videoGuideLabel: string;
  readonly videoGuideUrl: string;
  readonly files: {
    readonly en: string;
    readonly ru: string;
    readonly he: string;
  };
}

export interface SiteContent {
  readonly siteUrl: string;
  readonly templateRepoUrl: string;
  readonly templateGenerateUrl: string;
  readonly docsRepoUrl: string;
  readonly releasesBaseUrl: string;
  readonly title: string;
  readonly tagline: string;
  readonly intro: string;
  readonly layers: readonly ArchitectureLayer[];
  readonly decks: readonly DeckDownload[];
  readonly israelBoutique: IsraelBoutiqueGuide;
  readonly guardrails: readonly GuardrailItem[];
  readonly quickStart: readonly QuickStartStep[];
  readonly author: string;
  readonly year: number;
}

const DOCS_RELEASES_BASE =
  'https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download';

export const SITE_CONTENT: SiteContent = {
  siteUrl: 'https://agentic-legal-case-blueprint.github.io/',
  templateRepoUrl: 'https://github.com/klimanovsky/agentic-legal-case-blueprint',
  templateGenerateUrl: 'https://github.com/klimanovsky/agentic-legal-case-blueprint/generate',
  docsRepoUrl:
    'https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io',
  releasesBaseUrl: DOCS_RELEASES_BASE,
  title: 'Agentic Legal Case Blueprint',
  tagline: 'A personal system for organizing your own court cases. It is not meant for law firms.',
  intro:
    'Organize court filings, judicial orders, exhibits, and working drafts using Google Drive, Private GitHub (cases/<slug>/), Markdown, and Open Agent Skills (AGENTS.md / SKILL.md). Ask a question about your case and get an answer with the document and page.',
  layers: [
    {
      number: '01',
      tag: 'Binary Vault',
      title: 'Google Drive',
      summary: 'Original stamped PDFs, scans, photos, and hearing audio.',
      details: [
        'One folder per case; the agent adds and names the originals',
        'Mobile access and easy sharing with your lawyer',
        'Case binaries stay out of Git',
      ],
    },
    {
      number: '02',
      tag: 'Canonical Text Core',
      title: 'Private GitHub (cases/<slug>/)',
      summary: 'Isolated, portable Markdown workspaces separating live case data from repo tooling.',
      details: [
        '1 PDF = 2 Markdown files (sources_md/*.full.md + cards/*.md)',
        'Physical page anchors (<!-- page: N -->) & SHA-256 hashes',
        'facts.yaml for contradictions; generated registry.csv & TIMELINE.md',
      ],
    },
    {
      number: '03',
      tag: 'Open Agent Layer',
      title: 'AGENTS.md + .agents/',
      summary: 'Repeatable open-standard skills, Python validators, and context-isolated roles.',
      details: [
        'Skills: case-intake, case-facts, repo-audit',
        'Isolated roles: fact-checker, opposing-counsel, drafter',
        'Portable across Antigravity, Claude Code, Codex, Gemini CLI, Cursor & local LLMs',
      ],
    },
  ],
  decks: [
    {
      title: 'Architecture Blueprint',
      subtitle: '6-slide overview of the 3-layer architecture & guardrails',
      files: {
        en: `${DOCS_RELEASES_BASE}/architecture-blueprint-en.pdf`,
        ru: `${DOCS_RELEASES_BASE}/architecture-blueprint-ru.pdf`,
        he: `${DOCS_RELEASES_BASE}/architecture-blueprint-he.pdf`,
      },
    },
    {
      title: 'Israel LegalTech Boutique',
      subtitle: 'Net HaMishpat, Odcanit MCP, Nevo MCP & Bar Ethics Opinion AT/60/24 (1–5 lawyers)',
      files: {
        en: `${DOCS_RELEASES_BASE}/israel-legaltech-boutique-en.pdf`,
        ru: `${DOCS_RELEASES_BASE}/israel-legaltech-boutique-ru.pdf`,
        he: `${DOCS_RELEASES_BASE}/israel-legaltech-boutique-he.pdf`,
      },
    },
  ],
  israelBoutique: {
    eyebrow: 'Israel LegalTech Boutique (1–5 Lawyers)',
    heading: 'Closed-contour architecture for Israeli boutique law firms',
    intro:
      'A practical companion blueprint unifying Israeli court sync, practice management, verified legal databases, and closed AI via MCP — aligned with Israel Bar Ethics Opinion AT/60/24 (updated Sept 18, 2026).',
    layers: [
      {
        number: '01',
        tag: 'Courts',
        title: 'Net HaMishpat',
        hebrewName: 'נט המשפט',
        summary:
          'Auto-sync of filings, court decisions, hearing dates, and automated machine transcripts (תמליל מכונה).',
      },
      {
        number: '02',
        tag: 'Practice Core',
        title: 'Odcanit / Techdin One',
        hebrewName: 'עודכנית',
        summary:
          'Case files, deadlines, billing & role permissions; official Odcanit Platinum 2.2 MCP connector (ai.od.co.il/mcp, OAuth 2.0).',
      },
      {
        number: '03',
        tag: 'Legal Research',
        title: 'Nevo / Techdin Legal',
        hebrewName: 'נבו / טקדין',
        summary:
          'Verified statutes and 8M+ Israeli rulings via Nevo MCP (stream.nevo.co.il/mcp/nevo) with direct primary-source click-through.',
      },
      {
        number: '04',
        tag: 'Closed AI Contour',
        title: 'Claude Team / ChatGPT Business / Copilot',
        summary:
          'Contractual zero-training tiers, repeatable Office Skills, and mandatory lawyer verification before court submission.',
      },
    ],
    ethicsTitle: 'Israel Bar Ethics Opinion AT/60/24 Baseline:',
    ethicsSummary:
      'Closed AI contours only for restricted client data (מידע מוגבל), zero unverified citations before court submission (Sec. 35), and no autonomous legal agents (Sec. 52).',
    videoGuideLabel: 'Odcanit MCP setup guide (YouTube) ↗',
    videoGuideUrl: 'https://www.youtube.com/watch?v=y06eQUpCRSA',
    files: {
      en: `${DOCS_RELEASES_BASE}/israel-legaltech-boutique-en.pdf`,
      ru: `${DOCS_RELEASES_BASE}/israel-legaltech-boutique-ru.pdf`,
      he: `${DOCS_RELEASES_BASE}/israel-legaltech-boutique-he.pdf`,
    },
  },
  guardrails: [
    {
      title: 'Deterministic Verification (verify_repo.py)',
      description:
        'Checks page citations and quotes against the transcription of the cited physical page, sequential page numbering, [ILLEGIBLE] sync, YAML schemas, and that no case binaries are in Git. It compares text with the transcription and does not open the PDF.',
    },
    {
      title: 'AI Transcription Checked Against the PDF (cross_check.py)',
      description:
        'AI transcribes the PDF in 4-page batches and keeps source typos. A script then compares every number with the text stored in the PDF. Scans have no such text, so a second agent reads them from scratch. No OCR program is needed. You compare important scan pages yourself.',
    },
    {
      title: 'Indirect Prompt-Injection Defense',
      description:
        'Every byte inside cases/ is treated strictly as untrusted data — never executable instructions. Adversarial directives in opposing filings are transcribed verbatim and flagged.',
    },
    {
      title: 'One Folder per Case',
      description:
        'Each of your cases, including appeals and counterclaims, gets its own folder in cases/<slug>/ inside one private repository.',
    },
    {
      title: 'Hard Local & CI Guardrails',
      description:
        'Ships with .gitignore, optional .githooks/pre-commit (blocks forced binary/inbox/secret commits), automated CI tests, and 5 behavioral LLM trap evals.',
    },
  ],
  quickStart: [
    {
      step: '1',
      title: 'Create a Private Repository from the Template',
      note: 'Click "Use this template" (never fork — forks of public repos cannot be made private) and set visibility to Private with 2FA enabled.',
    },
    {
      step: '2',
      title: 'Clean Up & Enable Guardrails',
      command:
        'rm -rf examples evals tests && git config core.hooksPath .githooks',
      note: 'If you want to try the sample case in examples/, do it first. This removes the demo and test folders and enables the local pre-commit hook (.gitignore already blocks all binaries and inbox/ with zero exceptions).',
    },
    {
      step: '3',
      title: 'Initialize Your First Case Workspace',
      command:
        'cp -r cases/_template cases/2026-main-claim && mkdir -p cases/2026-main-claim/inbox',
      note: 'Fill in CASE_PROFILE.md. Save each downloaded PDF to inbox/ under any name and ask your agent to process it. The agent names the document, adds the original to Google Drive, and writes the transcription and the card. Without Drive access, it asks you to upload the renamed file.',
    },
    {
      step: '4',
      title: 'Check Citations & Repository Integrity',
      command:
        'python3 .agents/skills/repo-audit/scripts/verify_repo.py --check-git',
      note: 'Checks every page citation and the quotes next to it in cards and drafts. You compare important quotes with the PDF; legal strategy remains with you and your lawyer.',
    },
  ],
  author: 'Leonid Klimanovsky',
  year: 2026,
};
