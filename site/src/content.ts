export interface LayerCard {
  readonly number: string;
  readonly tag: string;
  readonly title: string;
  readonly hebrewName?: string;
  readonly summary: string;
}

export interface RiskItem {
  readonly risk: string;
  readonly safeguard: string;
}

export interface RolloutStep {
  readonly title: string;
  readonly note: string;
}

export interface SourceLink {
  readonly label: string;
  readonly url: string;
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

export interface SiteContent {
  readonly siteUrl: string;
  readonly templateRepoUrl: string;
  readonly docsRepoUrl: string;
  readonly projectName: string;
  readonly heading: string;
  readonly status: string;
  readonly intro: string;
  readonly layers: readonly LayerCard[];
  readonly dataFlow: string;
  readonly risks: readonly RiskItem[];
  readonly ethicsTitle: string;
  readonly ethicsSummary: string;
  readonly tools: string;
  readonly assistantRequirements: readonly string[];
  readonly assistantExamples: string;
  readonly rollout: readonly RolloutStep[];
  readonly checked: readonly string[];
  readonly notChecked: readonly string[];
  readonly sources: readonly SourceLink[];
  readonly personalIntro: string;
  readonly personalLayers: readonly string[];
  readonly decks: readonly DeckDownload[];
  readonly author: string;
  readonly year: number;
}

const DOCS_RELEASES_BASE =
  'https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io/releases/latest/download';

export const SITE_CONTENT: SiteContent = {
  siteUrl: 'https://agentic-legal-case-blueprint.github.io/',
  templateRepoUrl: 'https://github.com/klimanovsky/agentic-legal-case-template',
  docsRepoUrl:
    'https://github.com/agentic-legal-case-blueprint/agentic-legal-case-blueprint.github.io',
  projectName: 'Agentic Legal Case Blueprint',
  heading: 'AI Blueprint for a Small Israeli Law Firm',
  status:
    'Research and proposed design. This is not a working integration, and it has not been tested with Odcanit.',
  intro:
    'How a small firm could connect Net HaMishpat, Odcanit, Nevo, and a business AI assistant through MCP: what the products can do today, where the risks are, and in what order to introduce them.',
  layers: [
    {
      number: '1',
      tag: 'Courts',
      title: 'Net HaMishpat',
      hebrewName: 'נט המשפט',
      summary:
        'Filings, decisions, hearing dates, and machine transcripts. Odcanit downloads them into the case file.',
    },
    {
      number: '2',
      tag: 'Practice management',
      title: 'Odcanit',
      hebrewName: 'עודכנית',
      summary:
        'The only system of record: cases, documents, calendar, billing, permissions, and a log of changes.',
    },
    {
      number: '3',
      tag: 'AI assistant',
      title: 'Business AI assistant',
      summary:
        'Any tool that supports MCP and meets the firm’s requirements. Reads from Odcanit and prepares summaries, research notes, and first drafts.',
    },
    {
      number: '4',
      tag: 'Legal research',
      title: 'Nevo',
      hebrewName: 'נבו',
      summary:
        'Decisions and legislation. The assistant searches in Hebrew and returns links to the source.',
    },
  ],
  dataFlow:
    'The Odcanit connection works both ways: the AI can also add, change, and delete records and send SMS. In this design writing is off at first, and later each action needs a lawyer’s approval. Only the lawyer files with the court.',
  risks: [
    {
      risk: 'Ethical walls do not work through the connection',
      safeguard:
        'Odcanit does not enforce its internal restrictions between cases (מידור) over MCP. If the firm has such cases, do not connect Odcanit until it does.',
    },
    {
      risk: 'The AI can change or delete records',
      safeguard:
        'Start in Odcanit’s read-only mode. Later, allow writing only when a lawyer approves each action. Never allow deletion or SMS.',
    },
    {
      risk: 'Instructions hidden in the other side’s documents',
      safeguard:
        'Treat every incoming document as untrusted data. Plant such instructions in a test case and check that the AI ignores them.',
    },
    {
      risk: 'The AI provider stores client data',
      safeguard:
        'Require a contract with no training on the firm’s data, and check retention separately. Standard business plans may not include zero data retention.',
    },
    {
      risk: 'Wrong or invented citations',
      safeguard: 'A lawyer opens every cited decision in Nevo before using it.',
    },
  ],
  ethicsTitle: 'Israel Bar Ethics Opinion AT/60/24 (updated Sept 18, 2026):',
  ethicsSummary:
    'Failure to follow it may create a rebuttable presumption of an ethics violation (Sec. 4). The client’s consent does not cover data about other people in the case, and the lawyer personally verifies every source before it reaches a court (Sec. 35).',
  tools:
    'Odcanit in read-only mode, Nevo, and an AI assistant of the firm’s choice. The Nevo connector is currently documented only for Claude, so with another assistant search Nevo by hand.',
  assistantRequirements: [
    'Supports MCP',
    'Comes with a contract that rules out training on the firm’s data',
    'States how long data is kept and how to delete it',
    'Lets a lawyer approve each action',
  ],
  assistantExamples:
    'Examples checked in December 2026: Claude Team (from two members), ChatGPT Business (from one seat).',
  rollout: [
    {
      title: 'Rules',
      note: 'Decide which tools are allowed, which data is off limits, who is responsible, and when to tell the client.',
    },
    {
      title: 'Vendors',
      note: 'Check contracts, retention, deletion, training on data, and account settings.',
    },
    {
      title: 'Research without client data',
      note: 'Use Nevo with a checklist for opening and confirming every source.',
    },
    {
      title: 'A test case, then one real case, read-only',
      note: 'Check permissions, the change log, and planted instructions before any real data.',
    },
    {
      title: 'One repeatable task',
      note: 'Summarize court decisions. Compare 20 summaries with the originals and write down the errors.',
    },
    {
      title: 'More cases and tasks',
      note: 'Only after the previous step has worked.',
    },
  ],
  checked: [
    'Odcanit: connector address, sign-in, permission limits, read-only mode, change log',
    'Nevo: pilot terms and supported plans. The connector is a free pilot for subscribers, with no announced end date or price',
    'Claude Team and ChatGPT Business: seats, training on data, zero data retention',
    'Opinion AT/60/24, Sections 1–37',
  ],
  notChecked: [
    'Nothing here has been run with Odcanit or with a real firm’s data',
    'Whether the Nevo connector works with ChatGPT',
    'Techdin as an alternative: its links to Net HaMishpat and AI tools',
    'The later sections of the opinion, which were read only in summaries',
  ],
  sources: [
    {
      label: 'Odcanit: downloads from Net HaMishpat',
      url: 'https://kb.od.co.il/Article-2111',
    },
    {
      label: 'Odcanit: what is new in version 2.2',
      url: 'https://kb.od.co.il/Article-5430',
    },
    {
      label: 'Odcanit MCP FAQ',
      url: 'https://www.od.co.il/mcp-faq/',
    },
    {
      label: 'Odcanit setup video',
      url: 'https://www.youtube.com/watch?v=y06eQUpCRSA',
    },
    {
      label: 'Machine transcripts of hearings',
      url: 'https://jokopost.com/law/58704/',
    },
    {
      label: 'Nevo connector review',
      url: 'https://ai4law.co.il/nevo-claude-connector-pilot/',
    },
    {
      label: 'Claude Team seats',
      url: 'https://support.claude.com/en/articles/9266767',
    },
    {
      label: 'Zero data retention at Anthropic',
      url: 'https://code.claude.com/docs/en/zero-data-retention',
    },
    {
      label: 'ChatGPT Business',
      url: 'https://help.openai.com/en/articles/8792828',
    },
    {
      label: 'Opinion AT/60/24, Sections 1–37',
      url: 'https://israelbar.cld.bz/ai-based-tools-for-lawyers-opinion-60-24',
    },
    {
      label: 'Opinion overview: Pearl Cohen (English)',
      url: 'https://www.pearlcohen.com/israel-bar-association-issues-an-expanded-ethics-opinion-on-lawyers-use-of-ai/',
    },
    {
      label: 'Opinion overview: ai4law (Hebrew)',
      url: 'https://ai4law.co.il/israel-bar-ai-ethics-opinion-60-24-update/',
    },
    {
      label: 'Opinion overview: LALUM (Hebrew)',
      url: 'https://lalumapp.com/ethics/',
    },
  ],
  personalIntro:
    'The same ideas are built into Agentic Legal Case Template, a personal system for organizing your own court case. It has working code and has been tested on a fictional case. It is not a tool for law firms.',
  personalLayers: [
    'Google Drive keeps the original PDFs.',
    'A private GitHub repository keeps the text, one folder per case, with page numbers.',
    'AI agents answer with the document and page, and a script checks the quotes.',
  ],
  decks: [
    {
      title: 'Law Firm Blueprint',
      subtitle: 'Proposed AI architecture for a small Israeli law firm, 7 slides',
      files: {
        en: `${DOCS_RELEASES_BASE}/law-firm-blueprint-en.pdf`,
        ru: `${DOCS_RELEASES_BASE}/law-firm-blueprint-ru.pdf`,
        he: `${DOCS_RELEASES_BASE}/law-firm-blueprint-he.pdf`,
      },
    },
    {
      title: 'Agentic Legal Case Template',
      subtitle: 'A personal system for organizing your own court case, 6 slides',
      files: {
        en: `${DOCS_RELEASES_BASE}/legal-case-template-en.pdf`,
        ru: `${DOCS_RELEASES_BASE}/legal-case-template-ru.pdf`,
        he: `${DOCS_RELEASES_BASE}/legal-case-template-he.pdf`,
      },
    },
  ],
  author: 'Leonid Klimanovsky',
  year: 2026,
};
