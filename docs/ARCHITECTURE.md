# Architecture — Creovate

This document describes the **verified current frontend architecture** and explicitly marks backend, database, and future architecture decisions as `TBD`. Do not treat proposed directions as finalized architecture.

## 1. Architecture Overview

Today, Creovate is organized as a separated **`frontend/` + `backend/`** repository. The `frontend/` app is a **client-side-only single-page application (SPA)** built with React and Vite. The `backend/` directory is a **reserved placeholder** — there is **no backend server, no database, no authentication service, and no external API client**. All data displayed in the UI comes from static JavaScript exports in `frontend/src/data/dashboardData.js`.

```text
Browser
  └── frontend/index.html
        └── frontend/src/main.jsx (loads global.css + renders <App />)
              └── frontend/src/App.jsx (holds UI state: activePage, searchQuery, notifications)
                    └── MainLayout
                          ├── Sidebar (navigation items + mobile drawer)
                          ├── Topbar (search, notifications popover, profile dropdown)
                          └── <main>
                                ├── Dashboard (Overview — reads demo arrays & stats)
                                └── ModulePlaceholder (7 planned module views)
```

## 2. Frontend Structure

| Path | Responsibility |
|---|---|
| `frontend/index.html` | HTML shell, viewport meta, Inter font link, `/favicon.svg` |
| `frontend/public/favicon.svg` | Static favicon asset served at root |
| `frontend/src/main.jsx` | React root mount with `React.StrictMode` and global CSS import |
| `frontend/src/App.jsx` | Top-level UI state (`activePage`, `searchQuery`, `notifications`), query filtering via `useMemo`, page switching |
| `frontend/src/styles/global.css` | Brand CSS variables, resets, layout shell, components, status pills, responsive breakpoints (`1180px`, `960px`, `640px`) |
| `frontend/src/assets/creovate-logo.svg` | Brand mark imported into `Sidebar.jsx` |
| `frontend/src/data/dashboardData.js` | Static demo profile, KPIs, `7d`/`30d` chart series, recent/upcoming content, notifications, placeholder metadata |
| `frontend/src/pages/Dashboard.jsx` | Overview page: greeting, dynamic date, demo badge, KPI grid, chart card, upcoming queue, recent content table |
| `frontend/src/components/layout/MainLayout.jsx` | Shell wrapper, mobile sidebar open state, body scroll lock, Escape handler |
| `frontend/src/components/layout/Sidebar.jsx` | `NAV_GROUPS` / `ALL_NAV_ITEMS`, brand header, active nav indicator, drawer close button |
| `frontend/src/components/layout/Topbar.jsx` | Mobile menu toggle, global search + `Ctrl`/`Cmd+K` + cross-module popover, notifications popover, profile dropdown |
| `frontend/src/components/ui/StatCard.jsx` | Reusable KPI metric card with Lucide icon mapping |
| `frontend/src/components/ui/AnalyticsPreviewCard.jsx` | Recharts `AreaChart` inside `ResponsiveContainer` with `7D`/`30D` local state and custom tooltip |
| `frontend/src/components/ui/StatusBadge.jsx` | Color-coded pill for `Published`, `Scheduled`, `In Review`, `Draft` |
| `frontend/src/components/ui/EmptyState.jsx` | Reusable empty/no-results panel with optional action button |
| `frontend/src/components/ui/ModulePlaceholder.jsx` | Standardized placeholder view for unbuilt modules |

## 3. Backend Architecture Status

**Status: `TBD` — Reserved `backend/` directory only; not implemented and not yet selected.**

The `backend/` folder contains only a minimal dependency-free `backend/package.json`, `backend/README.md`, and empty reserved `src/` and `tests/` directories. No framework-specific layers (`controllers/`, `models/`, etc.) are created yet.

Decisions pending before designing the backend:
- Whether V1 uses a custom backend API server or a Backend-as-a-Service (BaaS) platform.
- Runtime/framework, API style (REST vs. RPC/other), authentication provider, background jobs/reminders, and hosting platform.
- See [REQUIREMENTS.md](REQUIREMENTS.md) (OQ-01, OQ-04, OQ-06) and [TECH_STACK.md](TECH_STACK.md).

## 4. Database Architecture Status

**Status: `TBD` — Not implemented and not yet selected.**

No schema, ORM, migrations, or local database exist. Conceptual candidate entities are summarized in [REQUIREMENTS.md](REQUIREMENTS.md#9-data-requirements) and must be finalized after V1 scope is confirmed.

## 5. Component Responsibilities & Module Boundaries

- **Layout components (`frontend/src/components/layout/`):** Own chrome, navigation chrome, overlays, keyboard shortcuts, and responsive drawer behavior. Should remain unaware of backend/API details.
- **UI components (`frontend/src/components/ui/`):** Presentational/self-contained reusable widgets driven via props (minimal local UI state such as chart time-range toggle).
- **Pages (`frontend/src/pages/`):** Compose UI components into module views. Currently only `Dashboard.jsx` exists; future implemented modules should live alongside it (or migrate into `features/` only when justified).
- **Data layer (`frontend/src/data/`):** Currently holds static demo fixtures. When a backend/API is introduced, API service modules and state boundaries will be defined in an updated architecture review (`TBD`).

## 6. Data Flow (Current)

1. Static arrays/objects are imported into `frontend/src/App.jsx`, `frontend/src/pages/Dashboard.jsx`, and `frontend/src/components/layout/Topbar.jsx`.
2. User types in the Topbar search input → updates `searchQuery` state in `App.jsx`.
3. `App.jsx` derives `filteredRecent`, `filteredUpcoming`, and `combinedSearchResults` using `useMemo`.
4. Clicking **Mark all read** updates `notifications` state in `App.jsx`.
5. Clicking any sidebar item updates `activePage` state in `App.jsx`.
6. Toggling `7D`/`30D` updates local `range` state inside `AnalyticsPreviewCard.jsx`.

All state is **ephemeral in memory** and resets on page reload.

## 7. API Strategy

**Status: `TBD`.** No API client, environment variable config, error-handling interceptor, or server endpoints exist yet.

## 8. Security Considerations

- **Current prototype:** Zero user input persistence, zero authentication, zero server secrets, zero third-party SDK tracking. React auto-escapes rendered strings.
- **Future requirements (`TBD`):** Secure password/OAuth handling, server-side authorization checks per workspace, HTTPS, environment-variable secret management, input validation, rate limiting (especially for AI endpoints), and safe handling of external API tokens.

## 9. Failure Scenarios

- **Current prototype:**
  - *External font unavailable (offline/blocked):* Browser gracefully falls back to the system sans-serif stack defined in `--font-sans`.
  - *Zero search matches:* Handled with `EmptyState` components and clear-filter actions.
  - *Narrow viewports / large table:* `.table-scroll` wraps horizontal scrolling inside the card without breaking layout.
- **Future full-stack scenarios (`TBD`):** Network failures, auth token expiry, DB downtime, AI provider timeouts/rate limits, external social API revocation, and duplicate submissions.

## 10. Future Architecture Considerations (`TBD`)

- Introducing client-side URL routing so modules support deep links and browser history.
- Code-splitting large chart/module bundles if initial JS size grows (note current Vite >500 kB advisory from bundling Recharts + React together).
- Defining clear separation between UI components, API client/service layer, and validation logic once backend technology is chosen.
- Deciding whether AI generation and scheduled reminders run inline, via edge/serverless functions, or via background workers.
