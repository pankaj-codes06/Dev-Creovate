# Architecture Decision Records (ADRs) — Creovate

This log records only **confirmed** decisions and explicitly tracks unresolved choices as `Proposed` or `TBD`. Do not mark proposed decisions as `Accepted` without explicit owner confirmation.

---

## ADR-001 — Brand Identity & Visual Direction
- **Status:** Accepted (Confirmed)
- **Context:** Creovate requires a cohesive, modern SaaS aesthetic aligned with its positioning as a Creator Operating System (*"Your creativity. One command center."*).
- **Decision:** Use the Midnight (`#11111D`), Violet (`#8B5CF6`), Lavender (`#A78BFA`), Cloud (`#F8FAFC`), White (`#FFFFFF`), Text (`#1E293B`), and Muted text (`#64748B`) palette with Inter typography, subtle borders, and restrained motion/gradients.
- **Reason:** Creates a recognizable, minimal, professional workspace without visual clutter.
- **Consequences:** All new views and components reuse CSS custom properties from `frontend/src/styles/global.css`. Any major redesign requires an updated ADR.

---

## ADR-002 — JavaScript Only for Frontend (No TypeScript)
- **Status:** Accepted (Confirmed)
- **Context:** The project owner specified JavaScript-only React development for the Day 1 foundation so the codebase stays approachable and easy to explain.
- **Decision:** Use `.js` and `.jsx` files exclusively (ES Modules). Do not add TypeScript.
- **Reason:** Reduces setup overhead and keeps the solo-developer learning curve manageable.
- **Consequences:** Static type safety is absent; mitigated by clear component props, small modules, readable code, and (future `TBD`) linting/tests.

---

## ADR-003 — Frontend Foundation Stack
- **Status:** Accepted (Confirmed)
- **Context:** Creovate needed a fast, lightweight frontend foundation with clean iconography and chart support without unnecessary dependencies.
- **Decision:** Use **React** (`^19.3.1`), **React DOM** (`^19.3.1`), **Vite** (`^8.4.6`), **CSS3**, **Lucide React** (`^1.96.0`), and **Recharts** (`^3.11.3`). See [TECH_STACK.md](TECH_STACK.md).
- **Reason:** Minimal, modern, widely supported ecosystem matching project requirements.
- **Consequences:** Bundling Recharts + React currently triggers Vite's >500 kB single-chunk advisory; code-splitting may be added later if needed.

---

## ADR-004 — Explicit Demo Data Labeling on Early Prototype
- **Status:** Accepted (Confirmed)
- **Context:** Day 1 implements the dashboard UI before any backend, analytics, or social platform APIs exist.
- **Decision:** Keep sample data isolated in `frontend/src/data/dashboardData.js`, label metrics/charts/notifications visibly as demo data, and show placeholder screens for unbuilt modules.
- **Reason:** Prevents misleading users or future developers into thinking mock metrics or integrations are live.
- **Consequences:** Demo fixtures must be clearly replaced or gated when persistent backend features are introduced.

---

## ADR-005 — React State Navigation for Day 1 Prototype
- **Status:** Accepted for Day 1 Prototype Only *(URL Routing: `TBD`)*
- **Context:** Day 1 required interactive sidebar navigation across 8 views without introducing routing complexity prematurely.
- **Decision:** Manage `activePage` via React `useState` in `frontend/src/App.jsx`.
- **Reason:** Keeps Day 1 minimal with zero extra packages.
- **Consequences:** Reloading always resets to `Overview`, and browser Back/Forward buttons do not navigate between modules. Adding URL routing before V1 development is tracked as `OQ-10` in [REQUIREMENTS.md](REQUIREMENTS.md).

---

## ADR-006 — Separated Frontend + Backend Repository Layout
- **Status:** Accepted (Confirmed 2026-12-28)
- **Context:** Before selecting backend and database technologies, the project owner requested organizing Creovate into clean, independent `frontend/` and `backend/` folders without breaking the existing Vite prototype or prematurely assuming a backend framework.
- **Decision:** Move the React + Vite frontend into `frontend/` (keeping `src/components/ui/` as the single shared UI folder and preserving existing relative imports), create a minimal dependency-free `backend/` placeholder (`package.json`, `README.md`, reserved `src/` and `tests/`), and keep `docs/`, `AGENTS.md`, `AI_CONTEXT.md`, `README.md`, and `.gitignore` at the repository root. No root `package.json` or monorepo tooling is added.
- **Reason:** Clear separation of concerns for a solo developer while staying framework-agnostic until Phase 3 concludes.
- **Consequences:** Frontend commands (`npm run dev`, `npm run build`, `npm run preview`) run from `frontend/`. Backend framework/database choices remain `TBD`.

---

## Unresolved Decisions (`TBD` / Proposed)

| ID | Topic | Status | Linked Reference |
|---|---|---|---|
| **ADR-TBD-01** | Final V1 module scope (MoSCoW across 7 modules) | `TBD` | [REQUIREMENTS.md](REQUIREMENTS.md) OQ-01 |
| **ADR-TBD-02** | Client-side URL routing library | `TBD` | [REQUIREMENTS.md](REQUIREMENTS.md) OQ-10 |
| **ADR-TBD-03** | Backend architecture & runtime (custom server vs. BaaS) | `TBD` | [ARCHITECTURE.md](ARCHITECTURE.md) §3 |
| **ADR-TBD-04** | Database technology & schema design | `TBD` | [ARCHITECTURE.md](ARCHITECTURE.md) §4 |
| **ADR-TBD-05** | Authentication & authorization strategy | `TBD` | [REQUIREMENTS.md](REQUIREMENTS.md) FR-024 |
| **ADR-TBD-06** | AI provider & usage/cost guardrails | `TBD` | [REQUIREMENTS.md](REQUIREMENTS.md) §10 |
| **ADR-TBD-07** | External social platform integration strategy (API vs. manual) | `TBD` | [REQUIREMENTS.md](REQUIREMENTS.md) OQ-04 |
| **ADR-TBD-08** | Linting, formatting, and automated test stack | `TBD` | [TECH_STACK.md](TECH_STACK.md) §2 |
| **ADR-TBD-09** | Hosting, deployment, and budget plan | `TBD` | [REQUIREMENTS.md](REQUIREMENTS.md) OQ-06 |
| **ADR-TBD-10** | Git repository initialization & branching strategy | `TBD` | [BEST_PRACTICES.md](BEST_PRACTICES.md) §9 |
