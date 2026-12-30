# Roadmap — Creovate

Phased roadmap reflecting **verified actual progress**. Incomplete phases are **not** marked completed. Target dates are `TBD`.

| Phase | Name | Status | Summary |
|---|---|---|---|
| **Phase 1** | Project Discovery | **In Progress** | Vision & tagline confirmed; target persona, pain points, constraints, and V1 priorities remain open (`OQ-01`–`OQ-10`). |
| **Phase 2** | Requirements Engineering | **Drafted (`TBD`)** | Draft structure created in [REQUIREMENTS.md](REQUIREMENTS.md); awaits owner answers to finalize V1 scope, business rules, MoSCoW, and measurable NFRs. |
| **Phase 3** | Technology Investigation | **Not Started (`TBD`)** | Frontend prototype stack is verified ([TECH_STACK.md](TECH_STACK.md)). Backend, database, auth, AI, testing, linting, and hosting investigation has not started. |
| **Phase 4** | Architecture Review | **Not Started (`TBD`)** | Current frontend SPA architecture is documented in [ARCHITECTURE.md](ARCHITECTURE.md). Full-stack architecture review awaits Phase 2 & Phase 3 decisions. |
| **Phase 5** | Project Documentation | **Completed (Baseline)** | All 10 foundational docs created (`README.md`, `AI_CONTEXT.md`, `AGENTS.md`, `docs/*`). Must be updated continuously as `TBD` decisions close. |
| **Phase 6** | Foundation Setup | **Partial (Frontend Only)** | Frontend Day 5 prototype (`Overview` + `Content Library` CRUD + `Content Calendar` synced via `localStorage`) lives in `frontend/` and passes `npm run build` + headless Chrome QA; `backend/` is a reserved placeholder. Missing: Git init, linting/formatting, automated tests, env templates, backend/DB foundation (once chosen). |
| **Phase 7** | Core V1 Development | **Not Started** | Depends on finalizing V1 scope in [REQUIREMENTS.md](REQUIREMENTS.md), stack in [TECH_STACK.md](TECH_STACK.md), and architecture in [ARCHITECTURE.md](ARCHITECTURE.md). |
| **Phase 8** | Testing & Validation | **Not Started (Full V1)** | Day 1 frontend prototype passed manual/CDP browser QA across desktop, tablet, and mobile. Full V1 unit/integration/E2E/security/UAT testing awaits Phase 7. |
| **Phase 9** | Deployment | **Not Started** | Hosting platform, domain, environment config, monitoring, and launch checklist are `TBD`. |
| **Phase 10** | Future Improvements | **Not Started** | Potential V2+ items (`TBD`): live social platform APIs, advanced AI Studio workflows, team/editor collaboration, automated invoicing/payments, mobile app. |

---

## Key Dependencies & Gates

1. **Gate A (Before Phase 3):** Confirm V1 module scope, primary persona, manual vs. live integrations, and hosting/API budget (`OQ-01`–`OQ-06` in [REQUIREMENTS.md](REQUIREMENTS.md)).
2. **Gate B (Before Phase 4 & 6 full-stack setup):** Select backend, database, auth, linting, and testing tools and record accepted ADRs in [DECISIONS.md](DECISIONS.md).
3. **Gate C (Before Phase 7):** Complete full-stack foundation (Git init, lint/test scripts, health check, env examples, minimal persistence) without prematurely adding business features.
4. **Gate D (Before Phase 9):** Verify all confirmed V1 acceptance criteria, security checks, responsive layouts, and production build.
