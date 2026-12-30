# Software Requirements — Creovate

| Field | Value |
|---|---|
| **Project Name** | Creovate (*"Your creativity. One command center."*) |
| **Document Version** | 0.1.0 (Draft) |
| **Status** | Draft — V1 scope and business rules are **not finalized** (`TBD`) |
| **Last Updated** | 2026-12-24 |
| **Purpose** | Single source of truth separating confirmed facts from proposed/`TBD` requirements |

> **Important:** Per project rules in [AGENTS.md](../AGENTS.md), **V1 scope is NOT finalized**. Requirements listed below as `Proposed` or `TBD` must be confirmed by the project owner before implementation begins. Do not treat static demo UI entries (`Maya Patel`, sample platforms, sample metrics) as confirmed product requirements.

---

## 1. Problem Statement

**Confirmed vision:** Content creators manage content creation, planning, publishing, performance analytics, brand collaborations, and revenue across fragmented tools. Creovate aims to consolidate these workflows into one Creator Operating System.

**Detailed user pain-point validation:** `TBD` — target creator interviews and primary workflow bottlenecks have not yet been formally captured.

---

## 2. Product Objectives

**Confirmed:**
- Provide a clean, minimal, responsive web command center named **Creovate**.
- Unify creator content workflow and creator business visibility without clutter.
- Clearly distinguish sample/demo data from live data during early milestones.

**Proposed / `TBD`:**
- Reduce context switching across creator tools (quantitative reduction target `TBD`).
- Support end-to-end idea → draft → schedule → publish → review workflow (`V1` depth `TBD`).

---

## 3. Target Users

- **Confirmed high-level audience:** Content creators.
- **Specific primary persona:** `TBD` (e.g., solo YouTubers, short-form creators, newsletter writers, LinkedIn creators, or multi-platform full-time creators).
- **Secondary users:** `TBD` (e.g., editors, talent managers, virtual assistants, or brand contacts).
- *Note:* `Maya Patel` in `frontend/src/data/dashboardData.js` is a fictional **demo-only** profile, not a confirmed persona.

---

## 4. User Roles

| Role | Status | Description |
|---|---|---|
| **Creator / Workspace Owner** | Proposed (`TBD` confirm) | Owns a workspace and manages all content, plans, collaborations, and revenue records. |
| **Team Member / Editor / Manager** | `TBD` (Likely Future) | Collaborates on content drafts, scheduling, or review workflows. |
| **Administrator** | `TBD` (Likely Future) | Platform/system-level administration (if Creovate becomes multi-tenant commercial SaaS). |

Multi-user role permissions and workspace sharing are `TBD`.

---

## 5. Functional Requirements

> Every requirement below indicates its **status** (`Prototype Implemented (Demo)`, `Proposed`, or `TBD`) and **target version** (`TBD` where V1 vs. V2 is undecided).

### A. App Shell & Navigation
- **FR-001 — Responsive Navigation Shell:** Provide a persistent desktop sidebar, mobile/tablet drawer, and sticky topbar across all views. *(Status: Prototype Implemented — Demo; Priority: Proposed Must Have; Version: Confirmed Day 1 foundation)*
- **FR-002 — Client-Side Module Navigation:** Allow switching between `Overview`, `AI Studio`, `Content Library`, `Content Calendar`, `Analytics`, `Brand Collaborations`, `Revenue Manager`, and `Settings`. *(Status: Prototype Implemented via React state; URL routing: `TBD`; Version: `TBD`)*
- **FR-003 — Global Local Search & Shortcut:** Support local filtering across content entries, `Ctrl+K`/`Cmd+K` focus shortcut, clear action, empty states, and cross-module quick-results popover. *(Status: Prototype Implemented on static demo data; backend/persistent search: `TBD`)*
- **FR-004 — Notifications Popover:** Display notifications with unread badge and mark-all-read action. *(Status: Prototype Implemented on static demo data; real alerts/reminders: `TBD`)*
- **FR-005 — Profile Menu & Account Access:** Display creator profile menu and link to Settings. *(Status: Prototype Implemented with disabled Sign out; authentication: `TBD`)*

### B. Creator Dashboard (Overview)
- **FR-006 — Workspace Overview Summary:** Show welcome message, current date, four key KPIs (`Total Content`, `Published Posts`, `Total Views`, `Engagement Rate`), recent content list, upcoming content queue, and a views preview chart (`7D`/`30D`). *(Status: Prototype Implemented with static demo data; live data wiring: `TBD`)*
- **FR-007 — Quick Actions:** Provide one-click shortcuts to create content, schedule items, or log deals/income. *(Status: `TBD` / Not implemented; Version: `TBD`)*

### C. AI Studio
- **FR-008 — Content Idea & Hook Generation:** Generate topic ideas and opening hooks from a creator prompt. *(Status: Placeholder only; AI provider, cost limit, and V1 inclusion: `TBD`)*
- **FR-009 — Script, Caption & Hashtag Drafting:** Draft scripts, captions, and hashtags with platform-specific formatting. *(Status: Placeholder only; Version: `TBD`)*
- **FR-010 — Content Repurposing:** Convert one content item/script into formats tailored for additional platforms. *(Status: Placeholder only; Version: `TBD`)*

### D. Content Library
- **FR-011 — Content CRUD & Persistence:** Create, view, edit, archive, and delete content items with persistent storage. *(Status: Placeholder only; Version: `TBD`)*
- **FR-012 — Categories, Tags, Platforms & Statuses:** Organize content by category, tags, target platform(s), format, and lifecycle status. *(Status: Placeholder only; exact taxonomy: `TBD`)*
- **FR-013 — Library Search & Filtering:** Search and filter stored content by keyword, platform, status, category, or date. *(Status: Placeholder only; Version: `TBD`)*

### E. Content Calendar
- **FR-014 — Calendar Planning Views:** View scheduled content in monthly/weekly/queue layouts. *(Status: Placeholder only; Version: `TBD`)*
- **FR-015 — Scheduling, Deadlines & Status Tracking:** Assign/update publishing dates and review deadlines by platform and status. *(Status: Placeholder only; drag-and-drop: `TBD`; Version: `TBD`)*
- **FR-016 — Publishing Reminders:** Notify creators about upcoming scheduled items or overdue drafts. *(Status: Placeholder only; delivery channel email/in-app/push: `TBD`; Version: `TBD`)*

### F. Analytics
- **FR-017 — Performance Metrics Tracking:** Track views, likes, comments, shares, reach, and engagement rate. *(Status: Placeholder only; manual entry vs. API sync: `TBD`; Version: `TBD`)*
- **FR-018 — Platform Breakdown & Date Filtering:** Compare performance across platforms and filter by date range (`7D`, `30D`, custom `TBD`). *(Status: Prototype preview chart only; full module: `TBD`)*

### G. Brand Collaborations
- **FR-019 — Brand & Opportunity Management:** Store brand profiles, contacts, outreach/pitch notes, and sponsorship status. *(Status: Placeholder only; Version: `TBD`)*
- **FR-020 — Deliverables & Deadline Tracking:** Track campaign deliverables, briefs, approvals, and due dates linked to content items. *(Status: Placeholder only; Version: `TBD`)*

### H. Revenue Manager
- **FR-021 — Income & Expense Tracking:** Record income by source (sponsorships, affiliates, products, ad revenue — `exact categories TBD`) and creator expenses. *(Status: Placeholder only; Version: `TBD`)*
- **FR-022 — Invoices & Payment Status:** Track sponsorship invoices, due dates, and paid/pending/overdue status. *(Status: Placeholder only; PDF/payment gateway: `TBD`; Version: `TBD`)*
- **FR-023 — Financial Summaries:** Summarize net income, pending receivables, and earnings by source/period. *(Status: Placeholder only; tax/multi-currency rules: `TBD`; Version: `TBD`)*

### I. Settings & Identity (Cross-Cutting)
- **FR-024 — User Registration, Login & Session Management:** Secure authentication and workspace isolation. *(Status: Not implemented; auth strategy: `TBD`; Version: `TBD`)*
- **FR-025 — Workspace & Profile Settings:** Manage profile details, default currency/timezone, theme/display preferences, and notifications. *(Status: Placeholder only; Version: `TBD`)*

---

## 6. Non-Functional Requirements

> Quantitative SLA/performance targets are marked `TBD` pending owner confirmation.

| Category | Requirement / Current Baseline | Target |
|---|---|---|
| **Performance** | Fast interactive client rendering and small CSS/UI footprint; production build ~250ms today. | Load time / Core Web Vitals targets: `TBD` |
| **Security** | No secrets in client code; strict input validation and authZ once backend exists. | Auth standard, CSRF/XSS/rate-limit policy: `TBD` |
| **Privacy** | Demo data clearly labeled; no real PII collected in prototype. | Privacy policy / data deletion / retention rules: `TBD` |
| **Reliability** | Zero uncaught console/runtime errors (verified on Day 1 prototype). | Error budget / retry rules: `TBD` |
| **Availability** | Local Vite app only today. | Hosting uptime target: `TBD` |
| **Scalability** | Single-user static dataset today. | Expected users / items per workspace: `TBD` |
| **Maintainability** | Modular JavaScript + React components and CSS custom properties. | Linting, formatting & coverage targets: `TBD` |
| **Accessibility** | Semantic landmarks, `aria-*` labels, keyboard shortcuts, `Escape` closing, `:focus-visible` rings. | Formal WCAG compliance target (e.g., AA): `TBD` |
| **Usability** | Clean, minimal SaaS UI with clear empty states and feedback. | Usability test criteria: `TBD` |
| **Responsiveness** | Verified on `1440×900`, `768×1024`, and `390×844` with zero horizontal overflow. | Additional breakpoints/device matrix: `TBD` |
| **Backup & Recovery** | Not applicable yet (no persistent storage). | Backup cadence & restore objective: `TBD` |

---

## 7. Business Rules

All business rules below are **`TBD` (unresolved)** unless marked otherwise:
- **Content lifecycle statuses & allowed transitions:** Prototype demo uses `Draft`, `In Review`, `Scheduled`, `Published`. Exact confirmed statuses and whether backward transitions are allowed are `TBD`.
- **Content scheduling:** Timezone handling, past-date rules, and multi-platform scheduling of one item vs. separate records are `TBD`.
- **Platform associations:** Supported platforms list (demo includes `YouTube`, `Instagram`, `X`, `Substack`, `TikTok`, `LinkedIn`) is `TBD`.
- **Analytics calculations:** Exact engagement rate formula (e.g., `(likes + comments + shares) / views` vs. `/ reach`) and period-over-period comparison rules are `TBD`.
- **Brand collaboration lifecycle:** Deal stages (e.g., `Lead` → `Pitched` → `Negotiating` → `Contracted` → `In Production` → `Delivered` → `Paid`) are `TBD`.
- **Payment tracking & invoices:** Partial payments, overdue thresholds, invoice numbering, and tax/GST handling are `TBD`.
- **Revenue categories:** Confirmed categories are `TBD`.
- **Currency handling:** Single default currency vs. multi-currency conversion is `TBD`.
- **User permissions & data ownership:** Export/deletion rights and future team access boundaries are `TBD`.

---

## 8. User Workflows

Detailed finalized flows depend on V1 scope confirmation. Planned high-level flows to specify once V1 is locked:
1. Creator onboarding & workspace setup — `TBD`
2. Creating/drafting content with AI Studio — `TBD`
3. Saving & organizing content in Content Library — `TBD`
4. Planning/scheduling content on Content Calendar — `TBD`
5. Tracking publishing status & reminders — `TBD`
6. Reviewing content & platform analytics — `TBD`
7. Managing brand collaboration pipeline & deliverables — `TBD`
8. Tracking revenue, expenses & invoice statuses — `TBD`

*Alternate/failure paths (e.g., AI provider failure, validation error, network offline, duplicate entry) are `TBD`.*

---

## 9. Data Requirements

No database schema exists yet. Candidate conceptual entities (**proposed, not finalized**):
- **User / Creator Profile:** identity, preferences, timezone, default currency (`TBD`).
- **Workspace:** owner, settings (`TBD` whether 1:1 with User in V1).
- **Content Item:** title, body/script, format, platform(s), category, tags, status, scheduled/published timestamps, optional link to collaboration deliverable (`TBD`).
- **Analytics Snapshot:** content/platform reference, date, views, likes, comments, shares, reach, source (`manual` vs. `API`, `TBD`).
- **Brand / Collaboration:** brand details, contact, stage, rate, deliverables, deadlines (`TBD`).
- **Revenue / Expense / Invoice Entry:** type, category, amount, currency, status, date, linked collaboration (`TBD`).
- **Notification / Reminder:** recipient, message, trigger date, read state (`TBD`).

Validation rules, retention, and ownership boundaries are `TBD`.

---

## 10. External Integrations

| Integration | Status | Risks Requiring Investigation |
|---|---|---|
| **YouTube Data / Analytics API** | `TBD` (Likely Future) | OAuth verification, quota limits, read-only vs. upload scopes |
| **Instagram Graph API** | `TBD` (Likely Future) | Meta app review, Business/Creator account requirement, API restrictions |
| **TikTok API** | `TBD` (Likely Future) | Strict app approval, sandbox vs. production access, policy limits |
| **LinkedIn / X / Substack** | `TBD` (Likely Future) | Paid/restricted API tiers (e.g., X), lack of official Substack API |
| **AI Provider (LLM API)** | `TBD` | Usage cost, rate limits, privacy of creator drafts, hallucination review |
| **Payment / Invoicing Services** | `TBD` (Likely Future) | Fees, regional compliance, liability vs. simple ledger tracking |
| **Email / Notification Services** | `TBD` | Free-tier limits, deliverability, opt-in preferences |

- **Required for V1:** `TBD`
- **Optional for V1:** `TBD`
- **Future integrations:** `TBD`

---

## 11. Acceptance Criteria

- **Day 1 Frontend Prototype (already verified via headless Chrome QA):**
  - Given desktop (`1440×900`), tablet (`768×1024`), or mobile (`390×844`), when the app loads, then zero horizontal overflow and zero console/network errors occur.
  - Given any of the 8 sidebar items, when clicked, then `aria-current="page"` and the active view heading update accordingly.
  - Given a search query with zero matches, when entered on Overview, then empty states render cleanly and **Clear filter** restores all demo entries.
- **All proposed V1 functional requirements (FR-007–FR-025 and persistent versions of FR-002–FR-006):** Testable `Given / When / Then` acceptance criteria are **`TBD`** pending V1 scope confirmation.

---

## 12. MoSCoW Prioritization

**Unresolved (`TBD`).** V1 prioritization has **not** been finalized by the project owner. Every proposed module below awaits explicit classification:

- **Must Have:** `TBD`
- **Should Have:** `TBD`
- **Could Have:** `TBD`
- **Won't Have in V1:** `TBD`

---

## 13. Scope Definition

- **Currently implemented (Day 1 prototype):** App shell, React-state navigation, static-demo Overview dashboard, local search, local popovers, 7 placeholder pages. See [PROGRESS.md](PROGRESS.md).
- **V1 Scope:** `TBD` *(owner must select a realistic subset suitable for ~1 month solo development)*.
- **V2 Scope:** `TBD`
- **Long-term Vision:** All-in-one Creator Operating System uniting creation, planning, publishing, analytics, collaborations, and revenue.
- **Explicitly Out of Scope for Day 1 (confirmed):** Backend, database, authentication, real AI APIs, live social media integrations, payment systems.

---

## 14. Assumptions and Constraints

**Confirmed constraints:**
- Individual/solo developer; initial version target ~1 month; limited hosting budget (exact figure `TBD`).
- Frontend uses JavaScript only (no TypeScript) with React, Vite, CSS3, Lucide React, and Recharts.
- Demo data must never be presented as live data.

**Unverified assumptions:**
- Single-creator workspace precedes multi-user team collaboration.
- Creators publish across multiple platforms and want one unified planning/business view.
- Manual data entry may substitute for live social APIs in V1 (`TBD`).

**Third-party dependencies:** Unresolved external APIs (AI, social platforms, email, payments) are all `TBD`.

---

## 15. Risks and Dependencies

| Risk | Type | Potential Mitigation (`Proposed`) |
|---|---|---|
| Scope creep across 7 modules in ~1 month | Product / Schedule | Lock a minimal V1 vertical slice before coding |
| Restricted/paid social platform APIs | Integration / Cost | Start with manual entry / CSV import; evaluate APIs later |
| AI API cost spikes & data privacy concerns | Operational / Privacy | Cap usage, bring-your-own-key or defer AI, disclose data handling |
| Security gaps once auth/data persistence are added | Security | Select proven auth/DB services; follow OWASP basics; review early |
| Overengineering backend/DB for V1 | Technical | Prefer simplest architecture in [ARCHITECTURE.md](ARCHITECTURE.md) |
| Low switching incentive vs. Notion/Sheets | Adoption | Validate top pain point with real creators before building V2 |

---

## 16. Success Metrics

All quantitative success targets are **`TBD` (proposed indicators only, not confirmed targets)**:
- User activation rate (e.g., first content item created/planned) — target `TBD`
- Weekly active creators — target `TBD`
- Content items managed per active creator — target `TBD`
- End-to-end workflow completion rate — target `TBD`
- Self-reported time saved per week — target `TBD`
- 4-week retention — target `TBD`
- Qualitative user feedback / willingness to pay — target `TBD`

---

## 17. Open Questions

| ID | Question | Why It Matters | Impact on Requirements | Status |
|---|---|---|---|---|
| **OQ-01** | Which of the 7 modules belong in V1 vs. V2/Future? | Prevents unrealistic 1-month solo scope | Drives all MoSCoW & FR versions | Open |
| **OQ-02** | Who is the exact primary creator persona and core platforms? | Shapes taxonomy, formats, and UX | Impacts FR-012, FR-017, Integrations | Open |
| **OQ-03** | Is V1 strictly single-user or multi-user (teams/editors)? | Determines roles, authZ, and sharing | Impacts Section 4 & Data Requirements | Open |
| **OQ-04** | Manual data entry vs. live social/AI/payment integrations in V1? | Drives API costs, approvals, and risk | Impacts Section 10 & Risks | Open |
| **OQ-05** | Is Creovate a portfolio/student build or commercial SaaS? | Sets security, legal, billing, and hosting bar | Impacts NFRs & Constraints | Open |
| **OQ-06** | Exact budget limit for hosting, database, email, and AI APIs? | Constrains tech stack selection | Impacts [TECH_STACK.md](TECH_STACK.md) | Open |
| **OQ-07** | Confirmed content statuses, deal stages, revenue categories, and currency rules? | Prevents rework in data model & UI | Impacts Business Rules & Data Entities | Open |
| **OQ-08** | Exact analytics engagement-rate formula and comparison rules? | Ensures consistent KPI numbers | Impacts FR-006, FR-017, FR-018 | Open |
| **OQ-09** | Measurable NFR targets (load time, uptime, WCAG level, backup cadence)? | Makes NFRs verifiable | Impacts Section 6 & QA | Open |
| **OQ-10** | Should client-side URL routing be added before V1 backend work? | Enables deep links & browser Back/Forward | Impacts FR-002 & [ARCHITECTURE.md](ARCHITECTURE.md) | Open |
