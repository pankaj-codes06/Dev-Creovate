# Creovate

**Your creativity. One command center.**

Creovate is an envisioned creator management platform designed to help content creators, social media managers, agencies, and businesses organize their content workflows and creator operations from one centralized workspace.

> **Current status:** Frontend prototype (React + JavaScript + Vite) with verified **Overview**, **Content Library**, **Content Calendar**, and **Analytics** modules using browser `localStorage` and clearly labeled sample previews. Backend, database, authentication, AI generation, live social media integrations, and payments are **not implemented yet**. See [docs/PROGRESS.md](docs/PROGRESS.md).

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Proposed Solution](#proposed-solution)
- [Project Objectives](#project-objectives)
- [Target Audience](#target-audience)
- [Key Features](#key-features)
- [Functional Requirements](#functional-requirements)
- [Non-Functional Requirements](#non-functional-requirements)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Database Design (ERD)](#database-design-erd)
- [Project Folder Structure](#project-folder-structure)
- [Installation and Setup](#installation-and-setup)
- [How to Run the Project](#how-to-run-the-project)
- [Screenshots](#screenshots)
- [Current Implementation Status](#current-implementation-status)
- [Future Scope](#future-scope)
- [Learning Outcomes](#learning-outcomes)
- [Contributors](#contributors)
- [License](#license)

## Project Overview

Creovate brings core creator workflows—content planning, organization, scheduling, and workflow analytics—into a single minimal web application. The long-term vision expands this foundation into an all-in-one workspace covering AI-assisted drafting, cross-platform integrations, brand collaborations, and revenue tracking.

## Problem Statement

Content creators and small content teams commonly manage ideas, scripts, publishing dates, performance reviews, brand sponsorships, and income across disconnected spreadsheets, notes apps, calendars, and native platform tools. This fragmentation increases context switching, makes publishing deadlines harder to track, and obscures workflow visibility.

*Note: Formal user-interview validation of specific workflow bottlenecks remains `TBD` (see [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)).*

## Proposed Solution

A single, calm command center where content records are stored once and reused across every view:

- **Content Library** serves as the single source of truth for drafts, scheduled items, and published records.
- **Overview** summarizes live counts (`Total Content`, `Published Content`, `Scheduled Content`, `Draft Content`), recent activity, and upcoming scheduled items from those exact records.
- **Content Calendar** maps the same records onto a monthly local-timezone grid where users can inspect dates, add new scheduled content, and edit existing entries immediately.
- **Analytics** visualizes real workflow breakdowns (status, platform, content type, and monthly creation/publishing trends) calculated directly from saved records.
- **Future AI role:** Once an AI provider and privacy/cost limits are approved, **AI Studio** is intended to assist with brainstorming ideas, hooks, scripts, captions, hashtags, and format repurposing inside the same library. *No AI functionality is currently implemented.*

## Project Objectives

- Provide a centralized, responsive web interface for organizing creator content workflows.
- Maintain a single shared data model connecting Overview, Content Library, Content Calendar, and Analytics.
- Keep the codebase simple, modular, and JavaScript-only so it is maintainable by an individual developer.
- Clearly distinguish implemented features, local demo data, and planned future capabilities.

## Target Audience

| Segment | Status | Typical Needs |
|---|---|---|
| Individual content creators | Primary focus (long-term vision confirmed; V1 persona prioritization `TBD`) | Organize drafts, track publishing dates, monitor output |
| Social media managers & agencies | Envisioned audience (`TBD` for future multi-user releases) | Manage multi-platform calendars, approvals, and deliverables |
| Businesses running content channels | Envisioned audience (`TBD` for future releases) | Centralize content planning and reporting |

*Note: `Maya Patel` (`maya@creovate.demo`) in `frontend/src/data/dashboardData.js` is a fictional demo profile, not a real user or finalized persona.*

## Key Features

| Module | Current State | Summary |
|---|---|---|
| **Overview (Dashboard)** | Implemented (Local Sync + Demo Previews) | Dynamic KPIs (`Total`, `Published`, `Scheduled`, `Draft`), recent updates with status filters, upcoming scheduled queue, global search (`Ctrl`/`Cmd+K`), notifications popover, and separate demo-only Revenue & Views previews |
| **Content Library** | Implemented (`localStorage`) | Full Create/Read/Update/Delete, form validation, delete confirmation, title search, platform/status/type filters, sorting, malformed-JSON recovery, and empty states |
| **Content Calendar** | Implemented (Shared State) | Monthly local-timezone grid, previous/next/`Today` navigation, outside-month cell navigation, status chips & mobile dots, multi-item dates, platform/status filters, prefilled **Add Content**, and **Edit** |
| **Analytics** | Implemented (Verified) | Real Content Library KPIs (`Total`, `Published`, `Scheduled`, `Draft`, `In Review`), date filters (`7d`, `30d`, `90d`, `All time`), 4 Recharts charts (status, platform, type, monthly activity), plus separate demo-only reach preview |
| **AI Studio** | Placeholder Only | Planned prompt-assisted ideation, scripts, captions, hashtags, and repurposing |
| **Brand Collaborations** | Placeholder Only | Planned brand contacts, sponsorship pipeline, deliverables, and deadlines |
| **Revenue Manager** | Placeholder Only | Planned income/expense ledger, invoice status tracking, and summaries |
| **Settings** | Placeholder Only | Planned profile, workspace defaults, notification preferences, and future integrations |

## Functional Requirements

Canonical detailed requirements (including acceptance criteria, failure cases, business rules, and open questions) live in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md). V1 vs. V2 priorities remain **proposed (`TBD` for final approval)** except for confirmed prototype work.

| ID | Module | Requirement | Priority | Target | Status |
|---|---|---|---|---|---|
| `FR-001` | App Shell | Responsive sidebar, mobile/tablet drawer, and sticky topbar | Must Have | V1 | Implemented |
| `FR-002` | App Shell | Navigation across all 8 sidebar views (URL routing `TBD`) | Must Have | V1 | Implemented (React state) |
| `FR-003` | App Shell | Global search with `Ctrl`/`Cmd+K`, clear button, and quick-results popover | Should Have | V1 | Implemented (local) |
| `FR-004` | App Shell | Notifications popover with per-item read toggle and mark-all-read | Could Have | V1 | Implemented (demo data) |
| `FR-005` | App Shell | Profile dropdown linking to Settings (`Sign out` disabled until auth exists) | Must Have | V1 | Implemented (demo) |
| `FR-006` | Overview | Dynamic KPIs, recent content, upcoming scheduled queue, and demo previews | Must Have | V1 | Implemented |
| `FR-007` | Overview | One-click quick actions for creating content or logging records | Could Have | V1 (`TBD`) | Planned |
| `FR-008` | AI Studio | Prompt-based idea and hook generation | Should Have | V2 (`TBD`) | Placeholder |
| `FR-009` | AI Studio | Script, caption, and hashtag drafting | Could Have | V2 (`TBD`) | Placeholder |
| `FR-010` | AI Studio | Cross-platform content repurposing | Could Have | Future | Placeholder |
| `FR-011` | Content Library | Create, view, edit, and delete content items with persistence | Must Have | V1 | Implemented (`localStorage`) |
| `FR-012` | Content Library | Organize items by type, platform, status, description, caption, and hashtags | Must Have | V1 | Implemented (`localStorage`) |
| `FR-013` | Content Library | Search, filter (platform/status/type), and sort saved content | Must Have | V1 | Implemented (`localStorage`) |
| `FR-014` | Content Calendar | Monthly calendar view with weekday alignment and month navigation | Must Have | V1 | Implemented |
| `FR-015` | Content Calendar | Select dates, add scheduled content, edit items, and filter by platform/status | Should Have | V1 | Implemented |
| `FR-016` | Content Calendar | Publishing reminders and overdue alerts | Could Have | V2 (`TBD`) | Placeholder |
| `FR-017` | Analytics | Content counts, status/platform/type distributions, and monthly activity | Should Have | V1 | Implemented (Verified) |
| `FR-018` | Analytics | Date-range filtering (`7d`, `30d`, `90d`, `All time`) and live social metrics | Should Have | V1 local / Future API | Local implemented; API `TBD` |
| `FR-019` | Brand Collaborations | Manage brand contacts, notes, and sponsorship stages | Should Have | V2 (`TBD`) | Placeholder |
| `FR-020` | Brand Collaborations | Track campaign deliverables and deadlines | Could Have | V2 (`TBD`) | Placeholder |
| `FR-021` | Revenue Manager | Track income sources and expenses | Could Have | V2 (`TBD`) | Placeholder |
| `FR-022` | Revenue Manager | Manage invoices and payment statuses | Won't Have (V1) | V2 / Future | Placeholder |
| `FR-023` | Revenue Manager | Financial summaries by period and category | Could Have | V2 (`TBD`) | Placeholder |
| `FR-024` | Identity | User registration, login, session management, and workspace isolation | Must Have | V1 (`TBD`) | Planned |
| `FR-025` | Settings | Profile, timezone, currency, display, and notification preferences | Should Have | V1 (`TBD`) | Placeholder |
| `FR-026` | Identity | Password reset and account deletion | Should Have | V1 (`TBD`) | Planned |
| `FR-027` | Platforms | Manual platform selection without live API tokens | Must Have | V1 | Implemented (local) |
| `FR-028` | Platforms | OAuth connection to external social media APIs | Won't Have (V1) | Future | Planned |
| `FR-029` | Platforms | Automated cross-platform publishing | Won't Have (V1) | Future | Planned |
| `FR-030` | Revenue Manager | External payment gateway integration | Won't Have (V1) | Future | Planned |

*No automatic publishing, live social API integration, payment gateway, or AI API integration is implemented or assumed for V1.*

## Non-Functional Requirements

Full measurable criteria and verification status are tracked in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md). Numeric targets are **proposed (`TBD` to confirm)**, not compliance claims or SLAs.

| ID | Category | Requirement | Proposed Acceptance Criterion |
|---|---|---|---|
| `NFR-001` | Performance | Responsive local UI interactions | Clean Vite build; smooth local filtering and rendering (Core Web Vitals `TBD`) |
| `NFR-002` | Security | Protect secrets and isolate user data | Zero secrets in Git/client bundles; server-side authZ when backend exists |
| `NFR-003` | Reliability | Avoid runtime crashes and handle bad data | Safe malformed `localStorage` recovery; explicit empty/error states |
| `NFR-004` | Scalability | Support growing workspaces | Paginate/filter server records once backend persistence is added |
| `NFR-005` | Usability | Clear, minimal, consistent SaaS interface | Reuse `frontend/src/styles/global.css` tokens; clearly label demo data |
| `NFR-006` | Accessibility | Keyboard and screen-reader support | Semantic HTML, native buttons, `:focus-visible`, `aria-*`, `Escape` closing (formal WCAG target `TBD`) |
| `NFR-007` | Maintainability | Simple solo-developer codebase | JavaScript-only (`.js`/`.jsx`), modular folders, docs kept in sync |
| `NFR-008` | Responsiveness | Clean desktop, tablet, and mobile layout | Zero horizontal overflow verified on `1440×900`, `768×1024`, `390×844` |
| `NFR-009` | Data Integrity & Privacy | Validate inputs and separate demo data | Client validation enforced now; server validation, backups, and privacy notice required before public launch |
| `NFR-010` | Quality Assurance | Verified builds, unit tests, and browser checks | `npm --prefix frontend run build` exits `0`; `npm --prefix frontend test` passes (`13/13` via `node:test`); Chrome verified (Safari/Firefox `TBD`); UI/E2E stack `TBD` |

## Technology Stack

Verified from [frontend/package.json](frontend/package.json). Full trade-offs and unselected layers live in [docs/TECH_STACK.md](docs/TECH_STACK.md).

| Layer | Technology / Package | Version | Status |
|---|---|---|---|
| Language | JavaScript (ES Modules, no TypeScript) | `"type": "module"` | Confirmed & in use |
| UI Library | `react` / `react-dom` | `^19.3.1` | Installed |
| Build Tool | `vite` / `@vitejs/plugin-react` | `^8.4.6` / `^6.4.0` | Installed |
| Styling | CSS3 (custom properties) | — | In use |
| Icons | `lucide-react` | `^1.96.0` | Installed |
| Charts | `recharts` | `^3.11.3` | Installed |
| Font | Inter (Google Fonts + system fallback) | — | In use |
| Backend / DB / Auth / Routing / Tests | `TBD` | — | Not selected |

## System Architecture

```mermaid
flowchart LR
    U["Creator (Browser)"] --> App["App.jsx (Shared contentItems State)"]
    App --> LS[("Browser localStorage")]
    App --> D["Overview (Dashboard.jsx)"]
    App --> L["Content Library (ContentLibrary.jsx)"]
    App --> C["Content Calendar (ContentCalendar.jsx)"]
    App --> A["Analytics (Analytics.jsx)"]
    App --> P["Placeholders (AI, Brands, Revenue, Settings)"]
    D -. "reads pure helpers" .-> DS["dashboardSelectors.js"]
    C -. "reads pure helpers" .-> CU["calendarUtils.js"]
    A -. "reads pure helpers" .-> AU["analyticsUtils.js"]
    App -. "CRUD + safe load/save" .-> CS["contentStorage.js"]
```

The `backend/` directory is a reserved, dependency-free placeholder. Full data-flow notes and future backend considerations are documented in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Database Design (ERD)

No database exists yet—the current frontend persists only a flat `ContentItem` array in browser `localStorage`. A conceptual, database-agnostic **Entity Relationship Diagram (ERD)** covering all 17 justified entities (core content, identity/workspaces, platforms, notifications, analytics snapshots, brand collaborations, revenue/expenses, and planned AI generations) is documented in [docs/ERD.md](docs/ERD.md).

## Project Folder Structure

```text
Dev-Creovate/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/creovate-logo.svg
│   │   ├── components/
│   │   │   ├── layout/          # MainLayout.jsx, Sidebar.jsx, Topbar.jsx
│   │   │   └── ui/              # StatCard, StatusBadge, EmptyState, Modals, AnalyticsPreviewCard, ModulePlaceholder
│   │   ├── data/                # contentStorage, contentLibraryData, dashboardSelectors, calendarUtils, analyticsUtils, dashboardData
│   │   ├── pages/               # Dashboard, ContentLibrary, ContentCalendar, Analytics
│   │   ├── styles/global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tests/                   # analyticsUtils.test.js (node:test)
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── backend/                     # Reserved placeholder (stack TBD)
│   ├── src/.gitkeep
│   ├── tests/.gitkeep
│   ├── package.json
│   └── README.md
├── docs/                        # REQUIREMENTS, ARCHITECTURE, ERD, TECH_STACK, BEST_PRACTICES, DECISIONS, ROADMAP, PROGRESS
├── AGENTS.md
├── AI_CONTEXT.md
├── README.md
└── .gitignore
```

## Installation and Setup

**Prerequisites:** Node.js and npm (local environment observed: Node `v26.7.0`, npm `11.19.0`; minimum supported version `TBD`).

```sh
git clone https://github.com/pankaj-codes06/Dev-Creovate.git
cd Dev-Creovate/frontend
npm install
```

No backend service, database, or `.env` file is required for the current frontend prototype.

## How to Run the Project

Run these commands inside `frontend/`:

```sh
# Start development server with hot reload
npm run dev

# Run unit tests for Analytics pure helpers (built-in Node test runner)
npm test

# Build production bundle into frontend/dist/
npm run build

# Preview production bundle locally
npm run preview
```

*Note:* `npm test` runs `node --test` (`13/13` passing in `frontend/tests/analyticsUtils.test.js`, zero extra dependencies). `npm run build` succeeds (~309ms) with Vite's informational warning that the single JS chunk exceeds 500 kB (`769.74 kB` minified / `220.90 kB` gzip) because React and Recharts are bundled together. Automated linting and UI/E2E test scripts are not yet configured (`TBD`).

## Screenshots

No screenshot image files are currently committed to the repository. Headless Chrome QA captures for the implemented frontend modules were inspected locally outside the repository during verification.

## Current Implementation Status

- **Completed & verified (frontend build + headless Chrome QA):**
  - App shell, responsive sidebar/drawer, topbar search (`Ctrl`/`Cmd+K`), interactive notifications, profile dropdown.
  - **Content Library** CRUD with `localStorage` persistence, validation, delete confirmation, search/filter/sort, and malformed-JSON recovery.
  - **Overview** live sync with Content Library KPIs, Recent Content, Scheduled-only Upcoming Content, plus clearly separated demo-only Revenue strip and Reach chart.
  - **Content Calendar** monthly grid, navigation, multi-item dates, filters, prefilled Add Content, and Edit syncing back to Library & Overview.
  - **Analytics** workflow KPIs, date range filters, 4 Recharts charts (horizontal Platform bars for mobile legibility), verified pointer hover tooltips + demo `7D`/`30D` toggle, invalid-date warning, empty states, separated demo-only reach preview, and `13/13` unit tests for `analyticsUtils.js` (`node:test`). Browser compatibility: **Google Chrome verified**; Safari and Firefox not tested yet.
- **Not implemented (placeholder or `TBD`):**
  - `AI Studio`, `Brand Collaborations`, `Revenue Manager`, `Settings`.
  - Backend API, database, authentication, URL routing, automated UI/E2E tests, linting, CI/CD, and external platform/AI/payment integrations.

See [docs/PROGRESS.md](docs/PROGRESS.md) for feature status, bug fixes, test evidence, and pending work.

## Future Scope

Tracked by phase in [docs/ROADMAP.md](docs/ROADMAP.md):
- Finalize remaining open requirements (`OQ-05`–`OQ-10` and `OQ-03` user model).
- Select and configure backend, database, authentication, routing, linting, and testing tools.
- Progressively implement Settings, Brand Collaborations, Revenue Manager, AI Studio, and evaluated external platform integrations.

## Learning Outcomes

- Designing a modular React SPA with a single shared state source of truth and pure selector/utility layers.
- Safe client-side persistence (`localStorage` seeding, sanitization, recovery, and timezone-safe local date handling).
- Building accessible, responsive UI components and modals using plain CSS3 custom properties.
- Visualizing structured application data with Recharts while keeping real data strictly separated from demo previews.
- Maintaining honest, traceable project documentation aligned with actual repository state.

## Contributors

- **Pankaj Kumar** (`pankaj-codes06`) — Project Owner & Developer

## License

No `LICENSE` file is currently present in the repository (`TBD` — choose a license before public distribution).

---

*Documentation index:* [AI_CONTEXT.md](AI_CONTEXT.md) · [AGENTS.md](AGENTS.md) · [REQUIREMENTS](docs/REQUIREMENTS.md) · [ARCHITECTURE](docs/ARCHITECTURE.md) · [ERD](docs/ERD.md) · [TECH_STACK](docs/TECH_STACK.md) · [BEST_PRACTICES](docs/BEST_PRACTICES.md) · [DECISIONS](docs/DECISIONS.md) · [ROADMAP](docs/ROADMAP.md) · [PROGRESS](docs/PROGRESS.md)
