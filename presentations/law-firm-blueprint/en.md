---
marp: true
theme: case-blueprint
paginate: true
header: "Law Firm Blueprint — AI for a Small Israeli Law Firm"
footer: "© 2026 Leonid Klimanovsky · Proposed design, not a working integration · [agentic-legal-case-blueprint.github.io](https://agentic-legal-case-blueprint.github.io/) · CC BY 4.0"
---

<!-- _class: lead -->

# Law Firm Blueprint
## AI Architecture for a Small Israeli Law Firm

**Connecting Net HaMishpat (`נט המשפט`), Odcanit (`עודכנית`), Nevo (`נבו`), and a business AI assistant through MCP**

> **Status: research and proposed design.** This is not a working integration, and it has not been tested with Odcanit. Product facts come from vendor pages and public sources, checked in December 2026.

---

## 1. Four Layers, with a Lawyer at the End

```text
[1. Courts: Net HaMishpat (נט המשפט)]
   filings, decisions, hearing dates, machine transcripts (תמליל מכונה)
        │
        ▼  downloaded by Odcanit
[2. Practice management: Odcanit (עודכנית)]  the firm's only system of record
   cases, documents, calendar, billing, permissions, change log
        │  ▲
   read │  │ write: off at first, later only with a lawyer's approval
        ▼  │
[3. AI assistant: any business tool with MCP]  ◄── search and links ──►  [4. Legal research: Nevo (נבו)]
   summaries, research notes, first drafts                                  decisions and legislation
        │
        ▼
[Lawyer]  opens every source, approves every action, files with the court
```

The firm keeps working in Odcanit and Word. Nobody needs Git or Markdown, and there is no second archive.

---

## 2. What the Products Do Today

| Connection | What it does | Limits to plan for |
| :--- | :--- | :--- |
| **Net HaMishpat → Odcanit** | Downloads new decisions, motions, and hearing minutes into the case file and updates the calendar | The computer must be on, and the case needs its court number. Compare with the court site regularly |
| **Machine transcripts** (`תמליל מכונה`) | Hearing audio with synchronized text, since January 2026 | Only courtrooms with a recording system. Nobody has proofread the text |
| **Odcanit MCP** (`ai.od.co.il/mcp`, version 2.2) | Lets any AI tool that supports this type of MCP connection read cases, tasks, and the calendar, and also **add, change, and delete records and send SMS**. Actions are logged | **Ethical walls (`מידור`) are not enforced** through this connection. A read-only mode is available |
| **Nevo MCP** (`stream.nevo.co.il/mcp/nevo`) | Legal research in plain Hebrew, with links to the source in Nevo | A free pilot for subscribers, with no announced end date or price. Documented for Claude only, so with another AI tool search Nevo by hand |

Sources: [Net HaMishpat download guide](https://kb.od.co.il/Article-2111) · [machine transcripts](https://jokopost.com/law/58704/) · [Odcanit 2.2](https://kb.od.co.il/Article-5430) · [Odcanit MCP FAQ](https://www.od.co.il/mcp-faq/) · [Odcanit setup video](https://www.youtube.com/watch?v=y06eQUpCRSA) · [Nevo connector review](https://ai4law.co.il/nevo-claude-connector-pilot/)

---

## 3. Risks and Safeguards

| Risk | Safeguard |
| :--- | :--- |
| **Ethical walls do not work through MCP.** A lawyer could reach a case that is closed to them in Odcanit | If the firm has such cases, do not connect Odcanit until the vendor enforces `מידור` |
| **The AI can change or delete records and send SMS** | Start in read-only mode. Later, allow writing only when a lawyer approves each action. Never allow deletion or SMS |
| **Instructions hidden in the other side's documents** (prompt injection) | Treat every incoming document as untrusted data. Plant such instructions in a test case and check that the AI ignores them |
| **The AI provider stores client data** | Require a contract with no training on the firm's data. Check retention and deletion separately: standard business plans may not include zero data retention |
| **Wrong or invented citations** | A lawyer opens every cited decision in Nevo before using it |
| **A research question reveals the case** | Ask Nevo about the legal issue, without names or identifying facts |

Sources: [Odcanit MCP FAQ](https://www.od.co.il/mcp-faq/) · [zero data retention: Anthropic](https://code.claude.com/docs/en/zero-data-retention) · [OpenAI](https://help.openai.com/en/articles/8792828)

---

<!-- _class: compact -->

## 4. Ethics: Opinion `AT/60/24` (Updated Sept 18, 2026)

The National Ethics Committee of the Israel Bar Association updated Opinion **AT/60/24** (`את/60/24`). Failure to follow it may create a rebuttable presumption of an ethics violation (Sec. 4).

1. **Restricted client information (`מידע מוגבל`)** may not go into an open AI tool without the client's informed, explicit, and specific consent. Whether a tool is closed depends on the contract, the account, and the settings, not on the name of the plan.
2. **The client's consent does not cover other people.** Case files also contain data about the other side and witnesses.
3. **Every AI output is checked before use,** not only before filing. In court, the lawyer personally verifies every source (Sec. 35).
4. **No independent AI lawyers.** An AI agent may not make material decisions, advise clients, or file documents without a lawyer's approval.
5. **The firm needs its own rules:** approved tools, staff training, vendor checks, and access controls.

> A short summary, not legal or ethics advice. Read the [opinion itself](https://israelbar.cld.bz/ai-based-tools-for-lawyers-opinion-60-24) before relying on it. Privacy law applies separately. Summaries: [Pearl Cohen](https://www.pearlcohen.com/israel-bar-association-issues-an-expanded-ethics-opinion-on-lawyers-use-of-ai/), [ai4law](https://ai4law.co.il/israel-bar-ai-ethics-opinion-60-24-update/), [LALUM](https://lalumapp.com/ethics/).

---

<!-- _class: compact -->

## 5. One Set of Tools, Introduced Step by Step

**Tools:** Odcanit in read-only mode, Nevo, and an AI assistant of the firm's choice. The assistant must support MCP, come with a contract that rules out training on the firm's data, state how long data is kept and how to delete it, and let a lawyer approve each action.

*Examples checked in December 2026: Claude Team ([from two members](https://support.claude.com/en/articles/9266767)), ChatGPT Business ([from one seat](https://help.openai.com/en/articles/8792828)).*

1. **Rules.** Decide which tools are allowed, which data is off limits, who is responsible, and when to tell the client.
2. **Vendors.** Check contracts, retention, deletion, training on data, and account settings.
3. **Research without client data.** Use Nevo with a checklist for opening and confirming every source.
4. **A test case, then one real case, read-only.** Check permissions, the change log, and planted instructions before any real data.
5. **One repeatable task:** a summary of a court decision. Compare 20 summaries with the originals and write down the errors.
6. **More cases and tasks,** only after the previous step has worked.

> Move on when a step has produced results, not when a week has passed.

---

## 6. What Has Been Checked, and What Has Not

| Checked in public sources | Not checked |
| :--- | :--- |
| Odcanit: connector address, sign-in, permission limits, read-only mode, change log | Nothing here has been run with Odcanit or with a real firm's data |
| Nevo: pilot terms and supported plans | Whether the Nevo connector works with ChatGPT |
| Claude Team and ChatGPT Business: seats, training on data, zero data retention | **Techdin** (`טקדין`) as an alternative: its links to Net HaMishpat and AI tools |
| Opinion AT/60/24, Sections 1–37 | The later sections, which were read only in summaries |

**How I built this for myself.** The same ideas are built into Agentic Legal Case Template, my personal system for organizing a court case: documents are untrusted data, answers cite the page, and a script checks the quotes. It has been tested on a fictional case. The code is open: [github.com/klimanovsky/agentic-legal-case-template](https://github.com/klimanovsky/agentic-legal-case-template).

> © 2026 Leonid Klimanovsky (`CC BY 4.0`). An independent project, not affiliated with the vendors named here.
