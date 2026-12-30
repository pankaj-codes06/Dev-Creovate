# Creovate — Creator Operating System

**Your creativity. One command center.**

> **Current status:** Early Day 1 frontend prototype (React + JavaScript + Vite) using static demo data. Backend, database, authentication, AI generation, live analytics, and external integrations are **not implemented yet**. V1 scope and backend/database decisions remain **`TBD`** pending owner confirmation. See [docs/PROGRESS.md](docs/PROGRESS.md) and [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Vision and Goals](#3-vision-and-goals)
4. [Target Users](#4-target-users)
5. [Key Features](#5-key-features)
6. [Functional Requirements](#6-functional-requirements)
7. [Non-Functional Requirements](#7-non-functional-requirements)
8. [V1 Scope](#8-v1-scope)
9. [Future Roadmap](#9-future-roadmap)
10. [Technology Stack](#10-technology-stack)
11. [Project Structure](#11-project-structure)
12. [Installation and Setup](#12-installation-and-setup)
13. [Environment Variables](#13-environment-variables)
14. [Running the Project](#14-running-the-project)
15. [Documentation](#15-documentation)
16. [Current Implementation Status](#16-current-implementation-status)
17. [Contributing](#17-contributing)

---

## 1. Project Overview

**Creovate** is an envisioned all-in-one **Creator Operating System** designed to help content creators manage their content workflow and creator business from one calm, minimal command center.

Today, the repository uses a separated **`frontend/` + `backend/`** structure. The `frontend/` app contains a verified **Day 1 frontend prototype** built with React, JavaScript (no TypeScript), Vite, CSS3, Lucide React, and Recharts. The `backend/` directory is a **reserved placeholder** (no framework or database selected yet). All metrics, content entries, chart series, and notifications currently shown in the UI are **static demo-only placeholders** stored in `frontend/src/data/dashboardData.js`.

---

## 2. Problem Statement

Content creators commonly coordinate ideas, scripts, drafts, publishing schedules, performance tracking, brand sponsorships, and income tracking across disconnected tools.

Creovate aims to reduce context switching by bringing those workflows into one unified workspace.

*Note: Detailed user-interview validation of specific workflow bottlenecks is currently `TBD` (see [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)).*

---

## 3. Vision and Goals

### Product Vision
Provide a unified, minimal SaaS command center where content creators can plan, create, organize, review, and run the business side of their content in one place.

### Confirmed Goals
- Deliver a clean, minimal, responsive web interface named **Creovate** (*"Your creativity. One command center."*).
- Follow a JavaScript-only, lightweight frontend architecture that stays readable and maintainable for a solo developer ([ADR-002](docs/DECISIONS.md)).
- Clearly separate sample/demo data from live production data ([ADR-004](docs/DECISIONS.md)).

### Proposed Goals (`TBD` — quantitative targets unconfirmed)
- Reduce tool-switching overhead across content planning and creator business tasks.
- Support a connected idea → draft → schedule → publish → review workflow.
- Establish realistic V1 scope achievable by a solo developer in approximately one month with a limited hosting budget (exact budget `TBD`).

---
## core Functions
Authentication	                Sign up, login, logout, password reset
Overview Dashboard	          Total content, scheduled posts, published posts, total revenue.
AI Studio	                    Generate content ideas, hooks, scripts, captions, hashtags
Content Library	              Create, edit, delete, search, filter, organize content
Content Calendar	            Schedule content, manage deadlines, reminders
Social Media Management	        Add platforms, connect accounts, manage platform-specific content
Analytics	                    Views, likes, comments, engagement rate, follower growth
Brand Collaborations	        Add brands, manage sponsorships, track deals and deliverables
Revenue Manager	               Track total revenue, expenses, payments, invoices
Settings	                      Manage profile, preferences, account & platform settings

## 4. Target Users

- **Confirmed high-level audience:** Content creators.
- **Specific primary persona:** `TBD` (for example: solo YouTubers, short-form video creators, newsletter writers, LinkedIn creators, or multi-platform full-time creators — see `OQ-02` in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)).
- **Secondary users:** `TBD` (for example: editors, talent managers, virtual assistants, or brand contacts — see `OQ-03` in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)).

> **Demo data disclaimer:** `Maya Patel` (`maya@creovate.demo`) in `frontend/src/data/dashboardData.js` is a fictional placeholder profile used only for the Day 1 prototype, not a confirmed target user personal.



## 5. Key Features

Proposed modules represented in Creovate's vision and navigation shell:

| Module | Purpose | Current State |
|---|---|---|
| **Creator Dashboard (Overview)** | Summary of creator KPIs, upcoming queue, recent content, and chart preview | Prototype implemented (static demo data) |
| **AI Studio** | Brainstorming, hooks, scripts, captions, hashtags, and content repurposing | Placeholder page only |
| **Content Library** | Centralized drafts, published records, categories, tags, platforms, and statuses | Placeholder page only |
| **Content Calendar** | Visual planning, deadlines, publishing dates, and reminders | Placeholder page only |
| **Social Media Platform Management** | Managing target platform records and (future) external platform connections | Not a dedicated nav view; static platform labels in demo data only |
| **Analytics** | Performance tracking, engagement metrics, platform breakdowns, and date filters | Placeholder page (demo preview chart on Overview only) |
| **Brand Collaborations** | Brand records, sponsorship pipeline, deliverables, and deadlines | Placeholder page only |
| **Revenue Manager** | Income streams, expenses, invoices, payment status, and financial summaries | Placeholder page only |
| **Settings** | Creator profile, workspace preferences, notifications, and future integrations | Placeholder page only |


## 6. Functional Requirements

> **Important status & consistency note:**
> - **V1 vs. V2 scope is NOT finalized** (`OQ-01` in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)).
> - **Requirement IDs `FR-001`–`FR-025`** match [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md). Items **`FR-026`–`FR-030`** are **proposed additions** not yet synced back into `docs/REQUIREMENTS.md` (flagged for review — mainly to cover the *Social Media Platform Management* module and account lifecycle).
> - **Priority** (`Must Have`, `Should Have`, `Could Have`, `Won't Have`) and **Release** (`V1`, `V2`, `Future`) values below are **Proposed (`TBD` to confirm)** unless explicitly noted as part of the confirmed Day 1 prototype.
> - **No automatic publishing or live social media API integration is assumed in V1.**
> - Current Day 1 prototype items marked *Prototype (Demo)* use static in-memory data only; persistent implementations are **not built yet**.

### User Authentication and Account Management

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-024** | User Registration, Login & Session Management | Allow creators to register, sign in, maintain secure sessions, and sign out with workspace data isolation. Auth provider/strategy is `TBD`. | Must Have | V1 (`TBD`) | Not implemented (`Sign out` disabled in demo menu) |
| **FR-026** | Password Reset & Account Deletion *(proposed)* | Allow authenticated users to recover account access and request deletion of their account and workspace data. Exact flow and retention rules are `TBD`. | Should Have | V1 (`TBD`) | Not implemented |

### Creator Dashboard / Overview

*Note: `FR-001`–`FR-005` are shared app-shell and navigation requirements grouped under "App Shell & Navigation" in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).*

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-001** | Responsive Navigation Shell | Provide a persistent desktop sidebar, mobile/tablet slide-over drawer, and sticky topbar across all views. | Must Have *(Confirmed Day 1)* | V1 | Prototype implemented (Demo) |
| **FR-002** | Client-Side Module Navigation | Allow switching between all 8 sidebar views (`Overview`, `AI Studio`, `Content Library`, `Content Calendar`, `Analytics`, `Brand Collaborations`, `Revenue Manager`, `Settings`). URL routing is `TBD` (`OQ-10`). | Must Have *(Confirmed Day 1 state nav)* | V1 | Prototype implemented (React state only) |
| **FR-003** | Global Search & Shortcut | Filter content locally with `Ctrl+K`/`Cmd+K` focus shortcut, clear button, empty states, and cross-module quick-results popover. Persistent backend search is `TBD`. | Should Have | V1 | Prototype implemented (static demo data) |
| **FR-004** | Notifications Popover | Show notifications with unread indicator and mark-all-read action. Real backend alerts and delivery channels are `TBD`. | Could Have | V1 (`TBD`) | Prototype implemented (static demo data) |
| **FR-005** | Profile Menu & Account Access | Display creator profile summary and quick links to Settings and sign-out action. | Must Have | V1 | Prototype implemented (`Sign out` disabled) |
| **FR-006** | Workspace Overview Summary | Display welcome header, current date, four KPI cards (`Total Content`, `Published Posts`, `Total Views`, `Engagement Rate`), recent content list, upcoming queue, and `7D`/`30D` views chart preview. | Must Have | V1 | Prototype implemented (static demo data) |
| **FR-007** | Quick Actions | Provide shortcuts from Overview to create content, schedule an item, or log a collaboration/income entry (exact actions depend on finalized V1 modules). | Could Have | V1 (`TBD`) | Not implemented |

### AI Studio

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-008** | Content Idea & Hook Generation | Generate content topic ideas and opening hooks from a creator prompt. AI provider, cost cap, and privacy policy are `TBD`. | Should Have | V2 (`TBD`) | Placeholder only |
| **FR-009** | Script, Caption & Hashtag Drafting | Draft scripts, captions, and hashtags formatted for a chosen platform and tone. | Could Have | V2 (`TBD`) | Placeholder only |
| **FR-010** | Content Repurposing | Transform a single script or long-form content item into drafts tailored for additional platforms. | Could Have | Future (`TBD`) | Placeholder only |

### Content Library

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-011** | Content CRUD & Persistence | Create, view, edit, archive, and delete content items stored persistently in the user's workspace. | Must Have | V1 (`TBD`) | Placeholder only |
| **FR-012** | Categories, Tags, Platforms & Statuses | Organize content items by category, tags, target platform(s), format, and lifecycle status. Exact taxonomy and transitions are `TBD` (`OQ-07`). | Must Have | V1 (`TBD`) | Placeholder only |
| **FR-013** | Library Search & Filtering | Search and filter stored content by keyword, platform, status, category, or date. | Must Have | V1 (`TBD`) | Placeholder only |

### Content Calendar

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-014** | Calendar Planning Views | Display planned and scheduled content items across monthly, weekly, or queue views. Exact view set for V1 is `TBD`. | Must Have | V1 (`TBD`) | Placeholder only |
| **FR-015** | Scheduling, Deadlines & Status Tracking | Assign and update publishing dates, review deadlines, platforms, and status values directly from the calendar. Drag-and-drop rescheduling is `TBD`. | Should Have | V1 (`TBD`) | Placeholder only |
| **FR-016** | Publishing Reminders | Notify creators of upcoming publishing slots or overdue drafts. Delivery channel (in-app vs. email/push) is `TBD`. | Could Have | V2 (`TBD`) | Placeholder only |

### Social Media Platform Management

> *Not currently a standalone sidebar view or FR group in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md). Live social media API access and automated publishing are **not** assumed for V1.*

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-027** | Manual Platform Records *(proposed)* | Allow creators to select and manage target platform profiles/labels (e.g., YouTube, Instagram, LinkedIn, TikTok, X, Substack — confirmed list `TBD`) without requiring live API tokens. | Must Have | V1 (`TBD`) | Static demo labels only |
| **FR-028** | External Social Account Connection *(proposed)* | Connect external creator accounts via official OAuth APIs to pull basic profile/post metadata, subject to platform review, pricing, and policy approval. | Won't Have *(in V1)* | Future | Not implemented |
| **FR-029** | Automated Cross-Platform Publishing *(proposed)* | Publish or schedule posts directly to external social platforms from Creovate. Explicit non-goal for V1 pending API access and policy feasibility. | Won't Have *(in V1)* | Future | Not implemented |

### Analytics

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-017** | Performance Metrics Tracking | Record and view views, likes, comments, shares, reach, and engagement rate. Exact formula (`OQ-08`) and manual entry vs. CSV vs. API sync (`OQ-04`) are `TBD`. | Should Have | V1 manual / V2 sync (`TBD`) | Placeholder only |
| **FR-018** | Platform Breakdown & Date Filtering | Compare content performance by platform and filter across date ranges (`7D`, `30D`, custom `TBD`). | Should Have | V1 / V2 (`TBD`) | Demo preview chart on Overview only |

### Brand Collaborations

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-019** | Brand & Opportunity Management | Store brand details, contacts, pitch/outreach notes, and sponsorship pipeline stage. Exact stages are `TBD` (`OQ-07`). | Should Have | V2 (`TBD`) | Placeholder only |
| **FR-020** | Deliverables & Deadline Tracking | Track campaign briefs, deliverables, approvals, and due dates linked to content items. | Could Have | V2 (`TBD`) | Placeholder only |

### Revenue Manager

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-021** | Income & Expense Tracking | Log income entries by revenue category and track creator expenses. Categories and currency rules are `TBD` (`OQ-07`). | Could Have | V2 (`TBD`) | Placeholder only |
| **FR-022** | Invoices & Payment Status | Track sponsorship invoices, due dates, and paid/pending/overdue statuses. Automated PDF generation and payment gateways are `TBD`. | Won't Have *(in V1)* | V2 / Future (`TBD`) | Placeholder only |
| **FR-023** | Financial Summaries | Summarize net earnings, pending receivables, and income breakdown by source and period. Tax/GST and multi-currency conversion are `TBD`. | Could Have | V2 (`TBD`) | Placeholder only |
| **FR-030** | External Payment Gateway Integration *(proposed)* | Integrate third-party payment collection or payouts inside Creovate. Requires legal, fee, and regional compliance review. | Won't Have *(in V1)* | Future | Not implemented |

### Settings

| ID | Requirement Title | Description | Priority *(Proposed)* | Release *(Proposed)* | Status |
|---|---|---|---|---|---|
| **FR-025** | Workspace & Profile Settings | Manage creator profile details, timezone, default currency, display preferences, and notification settings. | Should Have | V1 (`TBD`) | Placeholder only |

---

## 7. Non-Functional Requirements

> **Note:** Numeric thresholds below are **proposed engineering targets (`TBD` to confirm)** — not contractual SLAs or formal compliance certifications. No NFR IDs currently exist in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) §6; these IDs are introduced here as proposed tracking identifiers.

| ID | Category | Requirement Description | Measurable Acceptance Criteria *(Proposed / `TBD`)* | Priority *(Proposed)* |
|---|---|---|---|---|
| **NFR-001** | Performance | Frontend pages and local interactions should feel responsive on standard laptop and mobile hardware. | Production build succeeds cleanly; local search/tab filtering responds without perceptible lag (`< 100ms` proposed); target Core Web Vitals (LCP/INP/CLS) `TBD`. | Must Have |
| **NFR-002** | Performance | Keep bundle size reasonable as new modules and charts are added. | Review bundle growth when adding routes/libraries; code-split heavy modules (e.g., Recharts) once chunk growth impacts load time (`target budget TBD`, current single chunk `~663 kB` / `~195 kB` gzip). | Should Have |
| **NFR-003** | Security | Protect secrets, credentials, and user configuration from client-side exposure. | Zero API keys, tokens, or credentials committed in source control or exposed in Vite client bundles (`.env*` gitignored). | Must Have |
| **NFR-004** | Security | Enforce authentication, workspace authorization, and input validation once backend services exist. | Every protected endpoint validates session identity, checks workspace ownership server-side, and rejects invalid payloads with clear `4xx` responses (`auth standard TBD`). | Must Have *(when backend exists)* |
| **NFR-005** | Security | Guard future AI and mutating endpoints against abuse and unintended spend. | Server-side rate limiting and per-user usage/cost caps enforced before enabling paid external APIs (`exact limits TBD`). | Should Have *(when AI exists)* |
| **NFR-006** | Scalability | Support growing single-creator workspaces without architectural rewrite. | Pagination/filtering on server-backed lists so workspaces with hundreds to thousands of content records stay responsive (`expected scale TBD`). | Should Have |
| **NFR-007** | Reliability & Availability | Avoid runtime crashes and degrade gracefully on empty states or failed network/external requests. | Zero uncaught console/runtime errors in verified flows; explicit loading, empty, and retry/error UI states once APIs exist. Hosting uptime target `TBD`. | Must Have |
| **NFR-008** | Reliability & Availability | Protect stored user data against accidental loss once persistence is added. | Automated backup/export plan and restore test documented before launching persistent V1 to real users (`backup cadence & RPO/RTO TBD`). | Should Have *(when DB exists)* |
| **NFR-009** | Usability | Maintain a calm, minimal SaaS interface consistent with Creovate's brand identity and design tokens. | Reuse `frontend/src/styles/global.css` custom properties; clearly label demo data; show helpful empty states with recovery actions (e.g., **Clear filter**). | Must Have |
| **NFR-010** | Usability | Core navigation and frequent tasks should be discoverable without documentation. | Navigation labels remain clear; keyboard search shortcut (`Ctrl+K`/`Cmd+K`) works across views; informal usability check target `TBD`. | Should Have |
| **NFR-011** | Accessibility | Support keyboard navigation and screen-reader semantics for interactive controls. | Semantic landmarks, native `<button>` controls, visible `:focus-visible` outlines, `aria-label`/`aria-current`/`aria-expanded`/`aria-pressed` attributes, and `Escape` closing for overlays/menus. | Must Have |
| **NFR-012** | Accessibility | Maintain readable color contrast and non-color-only status indicators. | Meet readable text/background contrast across Midnight/Cloud/White surfaces; formal conformance target (e.g., WCAG 2.1 AA) `TBD` — not yet audited formally. | Should Have |
| **NFR-013** | Maintainability | Keep code modular, JavaScript-only, and easy for a solo developer to understand and extend. | `.js`/`.jsx` only ([ADR-002](docs/DECISIONS.md)); clear `layout/` / `ui/` / `pages/` / `data/` boundaries; docs updated alongside architectural decisions. | Must Have |
| **NFR-014** | Maintainability | Standardize formatting, linting, and dependency hygiene. | Add linting/formatting tooling (`ESLint`/`Prettier` — `TBD`) and avoid unapproved dependencies per [AGENTS.md](AGENTS.md). | Should Have |
| **NFR-015** | Compatibility & Responsiveness | Render cleanly across desktop, tablet, and mobile viewports without horizontal page overflow. | Verified at `1440×900`, `768×1024`, and `390×844` with `scrollWidth <= innerWidth`; wide tables scroll inside `.table-scroll`; mobile popovers stay inside viewport bounds. | Must Have |
| **NFR-016** | Compatibility & Responsiveness | Function reliably across current evergreen desktop and mobile browsers. | Test in current Chrome/Chromium (verified); Safari, Firefox, and Edge verification matrix `TBD`. | Should Have |
| **NFR-017** | Data Integrity & Privacy | Keep demo fixtures strictly separated from real user records and avoid unintended data collection. | Sample data isolated in `frontend/src/data/dashboardData.js` and visually labeled **Demo data**; no third-party analytics/tracking SDKs active in prototype. | Must Have |
| **NFR-018** | Data Integrity & Privacy | Enforce schema/field validation and user data control once persistence launches. | Required fields, date formats, and numeric ranges validated before saving; data export/deletion policy and privacy notice defined prior to public launch (`exact compliance scope TBD`). | Must Have *(when DB exists)* |
| **NFR-019** | Testing & Quality Assurance | Verify every frontend change builds cleanly and passes visual/interactive checks before completion. | `npm run build` exits with code `0`; browser QA checks cover affected views, console errors, network status codes, and responsive viewports. | Must Have |
| **NFR-020** | Testing & Quality Assurance | Add automated regression testing as backend and business logic are introduced. | Select and configure unit/integration/E2E test tooling (`TBD`) during Phase 6 foundation setup; coverage targets `TBD`. | Should Have |

---

## 8. V1 Scope

**V1 scope is currently `TBD` (not finalized).**

Per [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) (`OQ-01`–`OQ-06`), the project owner has **not yet confirmed** which proposed modules belong in V1.

- **Confirmed Day 1 baseline (already built, demo data only):** App shell, React-state navigation, static-demo Overview dashboard, local search, popovers, 7 placeholder pages.
- **Explicitly excluded from Day 1 (confirmed):** Backend, database, authentication, real AI APIs, live social media integrations, payment processing.
- **Recommended direction *(proposal only, NOT confirmed)*:** Anchor a ~1-month solo V1 on one cohesive workflow (for example: Authentication + live `Overview` + `Content Library` + `Content Calendar` + minimal `Settings`, plus manual platform labels), deferring live social APIs, automated publishing, full invoicing/payments, and multi-user teams to V2/Future.

---

## 9. Future Roadmap

Reflects actual verified status from [docs/ROADMAP.md](docs/ROADMAP.md) (target dates `TBD`):

| Phase | Name | Status |
|---|---|---|
| Phase 1 | Project Discovery | **In Progress** (`OQ-01`–`OQ-10` open) |
| Phase 2 | Requirements Engineering | **Drafted (`TBD`)** |
| Phase 3 | Technology Investigation | **Not Started** (backend/DB/auth/AI/testing/hosting `TBD`) |
| Phase 4 | Architecture Review | **Not Started** (full-stack design `TBD`) |
| Phase 5 | Project Documentation | **Completed (Baseline)** |
| Phase 6 | Foundation Setup | **Partial (Frontend Only)** |
| Phase 7 | Core V1 Development | **Not Started** |
| Phase 8 | Testing and Validation | **Not Started (Full V1)** *(Day 1 prototype browser QA passed)* |
| Phase 9 | Deployment | **Not Started** |
| Phase 10 | Future Improvements | **Not Started** |

Potential V2 / Future enhancements (`TBD`): live social platform API sync, automated cross-platform publishing, advanced AI Studio workflows, brand collaboration pipeline, revenue/invoice ledger, team/editor permissions, automated reminders, and mobile apps.

---

## 10. Technology Stack

Verified from [frontend/package.json](frontend/package.json) (backend stack in [backend/package.json](backend/package.json) is `TBD`) — see [docs/TECH_STACK.md](docs/TECH_STACK.md) for full details:

| Layer | Technology / Package | Version | Status |
|---|---|---|---|
| Language | JavaScript (ES Modules, no TypeScript) | `"type": "module"` | Confirmed & installed |
| UI Library | `react` / `react-dom` | `^19.3.1` | Confirmed & installed |
| Build Tool | `vite` / `@vitejs/plugin-react` | `^8.4.6` / `^6.4.0` | Confirmed & installed |
| Styling | CSS3 (custom properties) | — | Confirmed & in use |
| Icons | `lucide-react` | `^1.96.0` | Confirmed & installed |
| Charts | `recharts` | `^3.11.3` | Confirmed & installed |
| Typography | Inter (Google Fonts + system fallback) | — | Confirmed & in use |
| URL Routing | `TBD` | — | Not installed |
| Backend / API | `TBD` | — | Not selected |
| Database / Auth | `TBD` | — | Not selected |
| Linting / Testing | `TBD` | — | Not installed |
| Hosting / CI | `TBD` | — | Not configured |

---

## 11. Project Structure

```text
CREOVATE/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── creovate-logo.svg
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── MainLayout.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Topbar.jsx
│   │   │   └── ui/
│   │   │       ├── AnalyticsPreviewCard.jsx
│   │   │       ├── EmptyState.jsx
│   │   │       ├── ModulePlaceholder.jsx
│   │   │       ├── StatCard.jsx
│   │   │       └── StatusBadge.jsx
│   │   ├── data/
│   │   │   └── dashboardData.js
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── backend/                     # Reserved placeholder — stack TBD
│   ├── src/
│   │   └── .gitkeep
│   ├── tests/
│   │   └── .gitkeep
│   ├── README.md
│   └── package.json
├── docs/
│   ├── REQUIREMENTS.md
│   ├── ARCHITECTURE.md
│   ├── TECH_STACK.md
│   ├── BEST_PRACTICES.md
│   ├── DECISIONS.md
│   ├── ROADMAP.md
│   └── PROGRESS.md
├── AGENTS.md
├── AI_CONTEXT.md
├── README.md
└── .gitignore
```

*Note: The workspace is not currently initialized as a Git repository (`git status` reports no `.git` directory).*

---

## 12. Installation and Setup

### Prerequisites
- **Node.js and npm** (local environment observed: Node `v26.7.0`, npm `11.19.0`; minimum supported version `TBD`).

### Install Dependencies (Frontend)
```bash
cd frontend
npm install
```

No database, backend server, or external API accounts are required to run the current Day 1 frontend prototype. The `backend/` directory currently has zero dependencies (`stack TBD`).

---

## 13. Environment Variables

**None required today.** The current prototype uses static local demo data and connects to zero external services, so no `.env` or `.env.example` file exists yet.

When backend, database, authentication, AI, email, or social platform integrations are selected (`TBD`), required variable names (without real secrets) will be documented here and in an `.env.example` template. Local `.env*` files are already excluded by [.gitignore](.gitignore).

---

## 14. Running the Project

Verified scripts from [frontend/package.json](frontend/package.json):

```bash
cd frontend

# Start the local Vite development server with HMR
npm run dev

# Build the production bundle into frontend/dist/
npm run build

# Preview the production build locally
npm run preview
```

*Notes:*
- `npm run build` succeeds (~250ms) with Vite's informational notice that the single JS chunk exceeds 500 kB (`~663 kB` minified / `~195 kB` gzip) because React and Recharts are bundled together.
- Automated lint, format, and test scripts are not yet configured (`TBD`).

---

## 15. Documentation

| Document | Purpose |
|---|---|
| [AI_CONTEXT.md](AI_CONTEXT.md) | Concise context snapshot for AI development assistants |
| [AGENTS.md](AGENTS.md) | Mandatory rules and workflow conventions for AI coding agents |
| [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) | Detailed requirements draft, workflows, business rules, and open questions (`OQ-01`–`OQ-10`) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Current frontend SPA architecture and `TBD` backend/DB status |
| [docs/TECH_STACK.md](docs/TECH_STACK.md) | Verified packages, versions, and unselected technology layers |
| [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md) | Naming, JS/CSS, accessibility, security, testing, and Git conventions |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Architecture Decision Records (ADRs) — confirmed vs. unresolved |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Phased roadmap from Project Discovery to Future Improvements |
| [docs/PROGRESS.md](docs/PROGRESS.md) | Verified progress log, placeholders, limitations, and next task |

---

## 16. Current Implementation Status

### Implemented (Frontend Prototype — Static Demo Data Only)
- Responsive Midnight/Cloud/White app shell (desktop sidebar `256px`, mobile/tablet drawer with backdrop, close button, body scroll lock, and `Escape` closing).
- Client-side navigation via React state across 8 views (no URL routing yet).
- **Overview** dashboard with greeting, dynamic current date, **Demo data** badge, 4 KPI cards, Recharts `7D`/`30D` area chart preview, Upcoming Content queue, and Recent Content table.
- Local content search (`Ctrl+K`/`Cmd+K`, clear button, empty states, cross-module quick-results popover).
- Notification popover ("Mark all read") and profile dropdown (`Sign out` disabled).
- Passed headless Chrome QA across `1440×900`, `768×1024`, and `390×844` with `0` console errors, `0` failed requests, and `0px` horizontal overflow.

### Not Implemented / Placeholder Only
- All 7 non-Overview views (`AI Studio`, `Content Library`, `Content Calendar`, `Analytics`, `Brand Collaborations`, `Revenue Manager`, `Settings`) show clean placeholder screens only.
- No backend API, database, authentication, persistent storage, URL routing, automated test suite, linter/formatter, AI generation, live analytics, social media API integrations, or payment processing.

See [docs/PROGRESS.md](docs/PROGRESS.md) for the complete status log.

---

## 17. Contributing

Creovate is currently an individual developer project (`repository/Git setup TBD`). Before making changes:

1. Read [AGENTS.md](AGENTS.md), [AI_CONTEXT.md](AI_CONTEXT.md), and [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md).
2. Keep frontend code in JavaScript (`.js`/`.jsx`) and reuse CSS custom properties in `frontend/src/styles/global.css`.
3. Do not add dependencies, modify the tech stack, or implement `TBD` requirements without explicit owner approval and matching ADR updates in [docs/DECISIONS.md](docs/DECISIONS.md).
4. Verify frontend changes with `npm run build` inside `frontend/` and responsive browser checks (desktop, tablet, mobile) before reporting completion.
5. Update relevant documentation (`README.md`, `AI_CONTEXT.md`, or `docs/*`) in the same change set.
6. Never commit or push without explicit permission.

*Last README update: 2026-12-28.*
