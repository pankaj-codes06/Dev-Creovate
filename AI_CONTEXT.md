# AI Context — Creovate

This document gives AI development assistants accurate, concise project context without re-reading prior conversations. For coding rules, read [AGENTS.md](AGENTS.md). For deeper details, follow the links below.

## Project Purpose

**Creovate** (*"Your creativity. One command center."*) is an envisioned all-in-one **Creator Operating System** to help content creators manage content planning, creation, publishing workflows, performance analytics, brand collaborations, and revenue in one workspace.

## Product Overview

Proposed product areas:
- Overview (Creator Dashboard)
- AI Studio
- Content Library
- Content Calendar
- Analytics
- Brand Collaborations
- Revenue Manager
- Settings

V1 vs. V2 boundaries are **not finalized**. Do not treat proposed features as confirmed V1 scope. See [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).

## Current Implementation (Verified)

The repository contains a polished **Day 5 frontend prototype** inside `frontend/` built with React, JavaScript, Vite, CSS3, Lucide React, and Recharts (see [docs/TECH_STACK.md](docs/TECH_STACK.md)):
- Responsive shell with Midnight sidebar (`#11111D`), refined active indicator, sticky topbar, mobile/tablet drawer, and Escape-key support.
- Client-side React state navigation (`activePage` in `frontend/src/App.jsx`) across 8 views.
- **Single source of truth for content:** `frontend/src/App.jsx` lifts `contentItems` state backed by `frontend/src/data/contentStorage.js` (`localStorage`), shared by `Overview`, `Content Library`, and `Content Calendar`.
- Functional `Overview` dashboard deriving **4 dynamic KPIs** (`Total Content`, `Published Content`, `Scheduled Content`, `Draft Content`), **Recent Content**, and **Upcoming Content** (`Scheduled` only, nearest date first) via pure helpers in `frontend/src/data/dashboardSelectors.js`. `Total Revenue` (`$4,850`) is isolated in a dashed **Demo only** strip (not calculated from content records).
- Functional **`Content Library`** CRUD module (`frontend/src/pages/ContentLibrary.jsx`) supporting create/edit modal with validation, delete confirmation modal, title search, platform/status/type filters, sorting, malformed-JSON recovery, and empty states.
- Functional **`Content Calendar`** module (`frontend/src/pages/ContentCalendar.jsx`, `frontend/src/data/calendarUtils.js`) supporting monthly local-timezone grid, prev/next/`Today` navigation, outside-month cell selection, multi-item dates, status chips/mobile dots, platform/status filters, selected-date panel, prefilled **Add Content** for date (`Scheduled`), and **Edit** via reused `ContentFormModal`.
- Local Topbar search across Content Library records (`Ctrl+K` / `Cmd+K`, clear button, empty states, cross-module quick-results popover) plus `All`/`Published`/`Scheduled`/`In Review`/`Draft` filter pills on Overview Recent Content.
- Interactive notification popover (per-item read/unread toggle, unread pill, "Mark all read") and profile dropdown (`Demo` badge, `Sign out` disabled).
- `7D` / `30D` Recharts **Performance Overview** area chart with dynamic period summary strip, dashed period average line, and custom tooltip (labeled demo-only).
- Clean placeholder pages for the remaining 5 navigation items.
- Real-browser headless Chrome QA passed on desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`) with zero console errors or horizontal overflow.

For the full breakdown, see [docs/PROGRESS.md](docs/PROGRESS.md).

## Confirmed Decisions

Recorded formally in [docs/DECISIONS.md](docs/DECISIONS.md):
- Brand identity: **Creovate**, tagline *"Your creativity. One command center."*, Midnight/Violet/Lavender/Cloud/White palette, Inter font.
- Frontend language: **JavaScript only** (no TypeScript).
- Frontend tooling: React + Vite + CSS3 + Lucide React + Recharts (`frontend/`).
- Repository layout: Separated `frontend/` (active React + Vite app) and `backend/` (reserved placeholder, stack `TBD`).
- Demo honesty: Static sample metrics and notifications must be clearly labeled as demo data, never represented as live data.

## Development Constraints

- JavaScript only (`.js` / `.jsx`); do not introduce TypeScript.
- Keep dependencies minimal; do not install packages without approval.
- Solo-developer project; target initial version timeline is approximately 1 month with a limited hosting budget (`exact budget TBD`).
- Backend, database, authentication, AI provider, and external API decisions are **`TBD`**.
- Workspace is **not yet a Git repository** (`git status` fails with no `.git` directory).

## Important Project Context

- **Do not assume dashboard labels are confirmed requirements.** Sample persona (`Maya Patel`), sample platforms (`YouTube`, `Instagram`, `X`, `Substack`, `TikTok`, `LinkedIn`), and sample statuses (`Draft`, `In Review`, `Scheduled`, `Published`) exist only as static demo data in `frontend/src/data/dashboardData.js`.
- **Single-chunk Vite warning:** `npm run build` (run from `frontend/`) succeeds (~250ms) with Vite's informational warning that the single JS chunk exceeds 500 kB due to bundling Recharts with React.
- **No automated test, lint, or format scripts** exist in `frontend/package.json` or `backend/package.json` yet.

## Current Milestone

**Day 5 Frontend Complete (`Content Calendar` synced with `Content Library` & `Overview`) · Phase 5 Documentation Baseline Complete** — **Phase 1–4** decisions remain partially open / `TBD` (notably final V1 scope confirmation, backend/database stack, and architecture review). See [docs/ROADMAP.md](docs/ROADMAP.md).

## Known Limitations

- Local browser persistence only — Content Library and Overview sync via browser `localStorage` (not a server database). `Total Revenue`, chart analytics series, and notifications remain static demo-only previews.
- No URL routing (browser Back/Forward buttons do not switch views).
- No backend API, database, authentication, or authorization.
- No real AI Studio generation, live Analytics, Brand Collaborations, Revenue Manager, or Settings persistence.
- No production social platform or payment integrations.
- No automated unit/integration/E2E test suite or CI pipeline.
- No Git repository initialized yet.
