# Roadmap

Organized by development phases and feature milestones. Incomplete work is kept unchecked; target dates are `TBD`.

## Phase 1 — Discovery & documentation
- [x] Define product vision, brand identity, and frontend-only JavaScript approach ([D01–D03](DECISIONS.md)).
- [x] Reorganize repository into `frontend/` + reserved `backend/` placeholder ([D06](DECISIONS.md)).
- [x] Establish and harmonize all 10 project documentation files (`Student_Project_Templates` style).
- [x] Add conceptual/logical Entity Relationship Diagram in [ERD.md](ERD.md) (no database implemented yet).
- [x] Initialize Git repository and push baseline to `https://github.com/pankaj-codes06/Dev-Creovate`.
- [ ] Resolve remaining open questions (`OQ-05`–`OQ-10`, plus single-user vs. multi-user in `OQ-03`) in [REQUIREMENTS.md](REQUIREMENTS.md).

## Phase 2 — Architecture & foundation tooling
- [ ] Select backend runtime/framework, database, authentication, and hosting ([TECH_STACK.md](TECH_STACK.md)).
- [ ] Complete full-stack architecture review ([ARCHITECTURE.md](ARCHITECTURE.md)) and finalize physical database schema from [ERD.md](ERD.md).
- [ ] Configure URL routing (`OQ-10`), linting/formatting, automated tests, `.env.example`, and backend health check (if a custom server is chosen).

## Phase 3 — Core content workflow (V1 prototype → persistent V1)
- [x] **App shell & navigation:** Responsive sidebar/drawer, topbar search (`Ctrl`/`Cmd+K`), interactive notifications, profile dropdown.
- [x] **Content Library CRUD (`localStorage`):** Create/edit/delete, validation, delete confirmation, search/filter/sort, malformed-JSON recovery.
- [x] **Overview dashboard sync:** Dynamic KPIs (`Total`, `Published`, `Scheduled`, `Draft`), Recent Content, Scheduled-only Upcoming Content, and isolated demo-only Revenue strip.
- [x] **Content Calendar:** Monthly grid aligned to local weekdays, month navigation, multi-item dates, filters, prefilled Add Content, and Edit syncing back to Library & Overview.
- [x] **Analytics module:** Real Content Library KPIs, date filters (`7d`/`30d`/`90d`/`All time`), 4 Recharts workflow charts, verified pointer hover tooltips, separated demo reach preview, headless Chrome QA, and `node:test` unit tests for `analyticsUtils.js` (`13/13` passing).
- [ ] **Settings module:** Real profile, timezone, default currency, and notification preferences.
- [ ] **Authentication & server persistence:** Replace `localStorage` with chosen backend/database and isolate workspaces per user.

## Phase 4 — Quality assurance & deployment
- [x] Add unit tests for Analytics pure calculation helpers (`frontend/tests/analyticsUtils.test.js` via built-in `node:test`).
- [ ] Add automated UI/integration/E2E test coverage for core workflows and remaining business rules.
- [ ] Complete cross-browser QA (Chrome verified; Safari and Firefox pending) and formal accessibility review.
- [ ] Configure production hosting, environment variables, backups, and deployment checklist.

## Phase 5 — Future expansions (V2+ — `TBD`)
- **AI Studio:** Prompt-assisted ideas, hooks, scripts, captions, hashtags, and repurposing *(requires provider choice, privacy disclosure, and cost cap)*.
- **Brand Collaborations:** Sponsorship pipeline, brand contacts, briefs, and deliverable checklists.
- **Revenue Manager:** Income/expense ledger, invoices, payment statuses, and future payment gateway evaluation.
- **Social media integrations:** Official OAuth connections, synced performance metrics, and optional publishing *(subject to API review, policy, and cost)*.
- **Team collaboration & reminders:** Multi-user roles/permissions and automated publishing reminders.
- **Bundle optimization:** Code-split Recharts if bundle size impacts measured load times.
