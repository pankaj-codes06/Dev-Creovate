# Requirements

> Status: **Draft (aligned with prototype on 2026-12-30).** V1 scope, business rules, and quantitative targets are **not finalized** (`TBD`) until open questions `OQ-05`–`OQ-10` are approved. Do not treat static demo fixtures (`Maya Patel`, sample revenue/views) as confirmed requirements.

## Problem

Content creators (and, longer term, social media managers, agencies, and businesses) manage ideas, drafts, schedules, performance reviews, brand deals, and income across disconnected apps. This fragmentation increases context switching and makes deadlines harder to track.

*Observation vs. assumption:* Fragmentation across tools is the core project premise; formal user-interview evidence (frequency, time lost, willingness to switch) is **`TBD`**.

## Users and roles

| Role / Segment | Status | Description |
|---|---|---|
| Individual content creator | Primary focus (`TBD` exact persona) | Owns a workspace and manages content, schedules, and analytics |
| Social media manager / agency / business | Envisioned future audience | Coordinates multi-channel workflows, approvals, and reporting |
| Team member / editor / admin | Future (`TBD`) | Multi-user permissions are deferred until single-user workflows are validated |

## Functional requirements

IDs `FR-001`–`FR-030` stay consistent with [README.md](../README.md#functional-requirements). Items not yet implemented are marked `Planned` or `Placeholder`.

### App shell and navigation
- **FR-001 — Responsive navigation shell:** As a creator, I want a sidebar, mobile/tablet drawer, and sticky topbar so that I can move between views on any screen. *(Implemented)*
  - Given desktop/tablet/mobile widths, when I open Creovate, then navigation adapts without horizontal overflow.
  - Failure case: Pressing `Escape` or clicking the backdrop closes the mobile drawer cleanly.
- **FR-002 — Module navigation:** Switch between `Overview`, `AI Studio`, `Content Library`, `Content Calendar`, `Analytics`, `Brand Collaborations`, `Revenue Manager`, and `Settings`. *(Implemented via React state; URL routing `TBD` — `OQ-10`)*
- **FR-003 — Global search & shortcut:** Filter content from the topbar using `Ctrl`/`Cmd+K`, clear button, and cross-module quick-results popover. *(Implemented on local `contentItems`)*
- **FR-004 — Notifications popover:** View alerts, toggle individual read/unread state, or mark all read. *(Implemented with demo data; real alerts `TBD`)*
- **FR-005 — Profile menu:** View account summary and navigate to Settings. *(Implemented; `Sign out` disabled until auth exists)*

### Overview (Dashboard)
- **FR-006 — Workspace overview summary:** As a creator, I want KPIs, recent updates, and upcoming scheduled posts derived from my Content Library so that I see live workflow status immediately. *(Implemented; `Total Revenue` and reach chart remain clearly labeled demo previews)*
  - Given content changes in Library or Calendar, when I return to Overview, then counts (`Total`, `Published`, `Scheduled`, `Draft`), Recent Content, and Upcoming Content update immediately.
  - Failure case: An empty library shows `0` counts and clear empty states without errors.
- **FR-007 — Quick actions:** One-click shortcuts to create content or log items directly from Overview. *(Planned — `TBD`)*

### Content Library
- **FR-011 — Content CRUD & persistence:** As a creator, I want to create, view, edit, and delete content items so that drafts are kept safely. *(Implemented via `localStorage`)*
  - Given a valid form, when I save, then the item persists across page reloads.
  - Failure case: Empty title, title under 3 characters, or `Scheduled` status without a date displays field errors and creates no record. Malformed `localStorage` JSON triggers a safe recovery warning instead of crashing.
- **FR-012 — Content metadata & statuses:** Store `title`, `description`, `contentType`, `platform`, `caption`, `hashtags`, `status` (`Draft`, `In Review`, `Scheduled`, `Published`), `scheduledDate`, `createdAt`, and `updatedAt`. *(Implemented; final taxonomy `TBD` — `OQ-07`)*
- **FR-013 — Search, filter & sort:** Search by title, filter by platform/status/type, and sort by created or scheduled date. *(Implemented)*

### Content Calendar
- **FR-014 — Monthly calendar view:** Display scheduled content aligned to local weekdays with previous/next month and `Today` controls. *(Implemented)*
- **FR-015 — Date interaction & filters:** Select any date to inspect/add content (preselecting `Scheduled` + chosen date), edit existing items, and filter by platform/status. *(Implemented)*
  - Failure case: Missing or impossible dates (e.g., `2026-02-31`) do not crash the grid; they are counted separately as undated/invalid.
- **FR-016 — Publishing reminders:** Automated reminders for upcoming or overdue posts. *(Placeholder — V2 `TBD`)*

### Analytics
- **FR-017 — Real workflow analytics:** Display `Total`, `Published`, `Scheduled`, `Draft`, and `In Review` counts plus status, platform, content type, and monthly creation/publishing charts from stored records. *(Implemented and verified)*
- **FR-018 — Date-range filtering & live metrics:** Filter local records by `Last 7 days`, `Last 30 days`, `Last 90 days`, or `All time`. Live views/reach/engagement require external APIs. *(Local filters verified; live API `TBD`)*

### Social media platforms
- **FR-027 — Manual platform selection:** Select target platforms without API tokens. *(Implemented locally)*
- **FR-028 — External OAuth account connection:** Connect creator accounts via official APIs (subject to platform approval/cost). *(Won't Have in V1 — Future)*
- **FR-029 — Automated cross-platform publishing:** Publish directly to social networks. *(Won't Have in V1 — Future)*

### AI Studio *(Placeholder — V2 `TBD`)*
- **FR-008 — Idea & hook generation:** Prompt-based ideas and opening hooks (provider/cost/privacy `TBD`).
- **FR-009 — Script, caption & hashtag drafting:** Platform-specific drafting.
- **FR-010 — Content repurposing:** Adapt one piece into multiple platform formats.

### Brand Collaborations *(Placeholder — V2 `TBD`)*
- **FR-019 — Brand & opportunity management:** Brand records, contacts, outreach notes, and sponsorship stages (`TBD` — `OQ-07`).
- **FR-020 — Deliverables & deadlines:** Track campaign deliverables linked to content items.

### Revenue Manager *(Placeholder — V2/Future `TBD`)*
- **FR-021 — Income & expense tracking:** Log income by category and creator expenses (`TBD` — `OQ-07`).
- **FR-022 — Invoices & payment status:** Manage sponsorship invoices and payment statuses. *(Won't Have in V1)*
- **FR-023 — Financial summaries:** Period and source breakdowns (tax/currency rules `TBD`).
- **FR-030 — External payment gateway integration:** Collect payouts inside Creovate. *(Won't Have in V1 — Future)*

### Identity and Settings *(Planned / Placeholder)*
- **FR-024 — Registration, login & sessions:** Secure user authentication and workspace isolation. *(Planned — stack `TBD`)*
- **FR-025 — Workspace & profile settings:** Profile, timezone, default currency, display, and notification settings. *(Placeholder)*
- **FR-026 — Password reset & account deletion:** Recover access and delete workspace data. *(Planned)*

## Quality and access (NFRs)

IDs align with [README.md](../README.md#non-functional-requirements). Quantitative targets are **proposed (`TBD`)**.

- **NFR-001 (Performance):** Fast local interactions and clean Vite build (Core Web Vitals targets `TBD`).
- **NFR-002 (Security):** No secrets in Git or client bundles; server-side authZ/validation once backend exists.
- **NFR-003 (Reliability):** Zero uncaught runtime errors; safe fallback for corrupt `localStorage` data; uptime target `TBD`.
- **NFR-004 (Scalability):** Paginate/filter server records once database persistence is added (target scale `TBD`).
- **NFR-005 (Usability):** Consistent design tokens, clear empty states, explicit demo labels.
- **NFR-006 (Accessibility):** Semantic HTML, native buttons, `:focus-visible`, `aria-*`, `Escape` closing (formal WCAG target `TBD`).
- **NFR-007 (Maintainability):** JavaScript-only (`.js`/`.jsx`), clear module boundaries, synchronized docs.
- **NFR-008 (Responsiveness):** Zero horizontal overflow verified at `1440×900`, `768×1024`, `390×844` across all implemented views.
- **NFR-009 (Data integrity & privacy):** Validate inputs before saving; keep demo data separate; define backup/privacy policy before public launch.
- **NFR-010 (QA):** Run `npm --prefix frontend run build` and browser checks before claiming completion; automated test stack `TBD`.
- **Access:** Currently single-browser local storage with no login. Server-side per-workspace access rules and tests are required once authentication is implemented.

## Business rules (`TBD` except prototype behavior)

- **Content statuses:** Prototype uses `Draft`, `In Review`, `Scheduled`, `Published`. Exact allowed transitions remain `TBD`.
- **Scheduling:** `Scheduled` items require a valid `YYYY-MM-DD` date; dates are handled in local calendar time to avoid UTC shifts.
- **Analytics honesty:** Never derive views, likes, reach, engagement rate, or revenue from Content Library counts. Engagement formula for future live analytics is `TBD` (`OQ-08`).
- **Deal stages, revenue categories, tax, currency:** All `TBD` (`OQ-07`).

## Scope

- **Working prototype (local only):** App shell, `Overview`, `Content Library` CRUD, `Content Calendar`, `Analytics`, manual platform labels.
- **Discovery direction for V1 (pending approval):** `Overview`, `Content Library`, `Content Calendar`, basic `Settings` (manual planning first).
- **Deferred (V2 / Future):** `AI Studio`, `Brand Collaborations`, `Revenue Manager`, publishing reminders, live social APIs, automated publishing, payment gateways, multi-user team permissions.

## Open questions

| ID | Question | Status |
|---|---|---|
| `OQ-01` | V1 module scope (`Overview`, `Library`, `Calendar`, basic `Settings`) | Discovery answer noted; pending final approval |
| `OQ-02` | Primary creator segment prioritization (all segments long term) | Discovery answer noted; pending final approval |
| `OQ-03` | Platforms (manual V1, all platforms long term) / single vs. multi-user | Clarify single vs. multi-user in V1 |
| `OQ-04` | Publishing (manual V1, direct APIs later) | Discovery answer noted; pending final approval |
| `OQ-05` | Portfolio/student build vs. commercial SaaS for V1 | Open |
| `OQ-06` | Budget limits for hosting, database, email, and AI APIs | Open |
| `OQ-07` | Final content statuses, deal stages, revenue categories, and currency rules | Open |
| `OQ-08` | Exact engagement-rate formula and period comparison rules | Open |
| `OQ-09` | Measurable NFR targets (load time, uptime, WCAG level, backup cadence) | Open |
| `OQ-10` | Add client-side URL routing before backend work? | Open |
