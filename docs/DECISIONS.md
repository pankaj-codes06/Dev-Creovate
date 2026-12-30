# Decision log

Only **confirmed** decisions are recorded as accepted. Unresolved choices remain in the open table at the bottom. Previous entries are preserved for traceability.

## D01 (ADR-001) — Brand identity and design system
- **Date and owner:** 2026-12-24, Pankaj Kumar
- **Status:** Accepted
- **Context:** Creovate needs a calm, consistent SaaS aesthetic matching its positioning (*"Your creativity. One command center."*).
- **Alternatives:** Default browser styling or a third-party UI component kit.
- **Choice and reason:** Midnight (`#11111D`), Violet (`#8B5CF6`), Lavender (`#A78BFA`), Cloud (`#F8FAFC`), White (`#FFFFFF`), Text (`#1E293B`), Muted (`#64748B`), Inter font, and CSS custom properties in `frontend/src/styles/global.css`. Keeps styling cohesive with zero extra dependencies.
- **Consequences:** All views reuse `:root` tokens; visual redesigns require a new decision.
- **Revisit when:** Dark/light theme switching or brand updates are requested.

## D02 (ADR-002) — JavaScript only (no TypeScript)
- **Date and owner:** 2026-12-24, Pankaj Kumar
- **Status:** Accepted
- **Context:** Keep the codebase approachable and easy to explain for an individual student/solo developer.
- **Alternatives:** TypeScript (`.ts`/`.tsx`).
- **Choice and reason:** `.js` and `.jsx` ES Modules only; avoids type-checking setup overhead during early milestones.
- **Consequences:** No compile-time type checking; mitigated by small modules, pure helpers, and explicit validation (`validateContentForm`).
- **Revisit when:** Team size grows or multi-module backend contracts benefit from static types.

## D03 (ADR-003) — Frontend foundation stack
- **Date and owner:** 2026-12-24, Pankaj Kumar
- **Status:** Accepted
- **Context:** Need a fast, lightweight React frontend with clean icons and charting support.
- **Alternatives:** Heavy component frameworks or custom SVG charts.
- **Choice and reason:** React `^19.3.1`, React DOM `^19.3.1`, Vite `^8.4.6`, CSS3, Lucide React `^1.96.0`, Recharts `^3.11.3` ([TECH_STACK.md](TECH_STACK.md)).
- **Consequences:** Fast builds (~320ms), but bundling Recharts triggers Vite's >500 kB chunk warning.
- **Revisit when:** Bundle size affects measured load time (add dynamic import / code-splitting).

## D04 (ADR-004) — Explicit demo data labeling
- **Date and owner:** 2026-12-24, Pankaj Kumar
- **Status:** Accepted
- **Context:** Some modules (`Total Revenue`, sample reach chart, notifications) remain static previews while Content Library data is stored locally.
- **Alternatives:** Present sample numbers without labels or hide unfinished sections completely.
- **Choice and reason:** Keep demo fixtures isolated in `frontend/src/data/dashboardData.js`, label them clearly in the UI, and show clean placeholder views for unbuilt modules.
- **Consequences:** Evaluators and developers never confuse sample previews with live or calculated data.
- **Revisit when:** Real backend/API data sources replace each demo preview.

## D05 (ADR-005) — React state navigation for prototype
- **Date and owner:** 2026-12-24, Pankaj Kumar
- **Status:** Accepted (prototype only; URL routing `TBD`)
- **Context:** Needed interactive navigation across 8 views without adding a router package prematurely.
- **Alternatives:** Adding `react-router-dom` immediately.
- **Choice and reason:** Manage `activePage` with `useState` in `frontend/src/App.jsx`. Keeps early milestones dependency-free.
- **Consequences:** Browser Back/Forward and deep links do not switch modules; reloads reset to `Overview`.
- **Revisit when:** Preparing V1 release or sharing direct links to modules (`OQ-10`).

## D06 (ADR-006) — Separated `frontend/` + `backend/` layout
- **Date and owner:** 2026-12-28, Pankaj Kumar
- **Status:** Accepted
- **Context:** Separate future backend work from the React + Vite frontend without assuming an unapproved backend framework.
- **Alternatives:** Keeping everything at root or setting up a monorepo workspace tool.
- **Choice and reason:** Moved frontend into `frontend/` (single `components/ui/` folder, unchanged imports), added minimal dependency-free `backend/` placeholder, kept docs at root, and skipped root `package.json`.
- **Consequences:** Run `npm` scripts inside `frontend/`. Backend framework/database remain `TBD`.
- **Revisit when:** Phase 3 approves a backend runtime, database, or BaaS approach.

## Unresolved decisions (`TBD`)

| Topic | Linked reference |
|---|---|
| Final V1 module scope & `OQ-05`–`OQ-10` | [REQUIREMENTS.md](REQUIREMENTS.md#open-questions) |
| URL routing library | `OQ-10` in [REQUIREMENTS.md](REQUIREMENTS.md) |
| Backend runtime/framework & database | [ARCHITECTURE.md](ARCHITECTURE.md), [TECH_STACK.md](TECH_STACK.md) |
| Authentication & authorization strategy | `FR-024` in [REQUIREMENTS.md](REQUIREMENTS.md) |
| AI provider, cost caps & social APIs | [REQUIREMENTS.md](REQUIREMENTS.md) |
| Linting, formatting & automated tests | [BEST_PRACTICES.md](BEST_PRACTICES.md) |
| Hosting, deployment & license | `OQ-06` in [REQUIREMENTS.md](REQUIREMENTS.md), [README.md](../README.md#license) |
