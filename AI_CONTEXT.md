# Project context

- **Users and problem:** Content creators (and, longer term, social media managers, agencies, and businesses) lose time coordinating drafts, schedules, performance reviews, sponsorships, and income across disconnected tools.
- **First release direction:** Discovery favors `Overview`, `Content Library`, `Content Calendar`, and basic `Settings` (with manual platform selection and planning before live integrations). Final V1 scope and remaining open questions (`OQ-05`–`OQ-10`) are awaiting confirmation.
- **Approved technologies:** JavaScript (ES Modules, no TypeScript), React `^19.3.1`, React DOM `^19.3.1`, Vite `^8.4.6`, CSS3, Lucide React `^1.96.0`, Recharts `^3.11.3` — see [docs/DECISIONS.md](docs/DECISIONS.md) and [docs/TECH_STACK.md](docs/TECH_STACK.md).
- **Current codebase:** `frontend/` implements `Overview`, `Content Library` (`localStorage` CRUD), `Content Calendar`, and `Analytics` (verified via headless Chrome QA, chart hover tooltips, and `13/13` `node:test` unit tests in `frontend/tests/analyticsUtils.test.js`) sharing one `contentItems` state in `frontend/src/App.jsx`. A conceptual/logical 17-entity future database schema is documented in [docs/ERD.md](docs/ERD.md). Safari/Firefox QA, UI/E2E tests, and linting remain `TBD`. `backend/` is a reserved empty placeholder (`stack TBD`).
- **Out of scope right now:** Backend API, database, authentication, AI generation APIs, live social media OAuth/auto-publishing, payment gateways, and multi-user permissions.
- **Open questions:** `OQ-05` (portfolio vs. commercial SaaS), `OQ-06` (budget limits), business rules (`OQ-07`, `OQ-08`), NFR targets (`OQ-09`), URL routing (`OQ-10`), and backend/DB/test stack selection.
- **Current task:** Analytics final QA verified (unit tests, tooltips, regressions, performance audit). Keep documentation accurate and do not commit or push without permission.

Read [docs/PROGRESS.md](docs/PROGRESS.md) and [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md). Before editing, restate the task and flag missing information. Refresh this brief when priorities or verified status change.
