# Architecture and data

> Current implementation is a **client-side React + Vite SPA** inside `frontend/` backed by browser `localStorage`. The `backend/` folder is a reserved placeholder with **no selected framework or database**.

## User journey

Creator opens Creovate → creates/edits content in **Content Library** or **Content Calendar** → `App.jsx` updates shared `contentItems` state and persists to `localStorage` → **Overview**, **Content Calendar**, and **Analytics** reflect changes immediately.

## System architecture

```mermaid
flowchart LR
    U["Creator (Browser)"] --> App["frontend/src/App.jsx\n(Shared contentItems state)"]
    App --> Store["contentStorage.js"]
    Store <--> LS[("localStorage\ncreovate_content_library_v1")]
    App --> Shell["MainLayout (Sidebar + Topbar)"]
    Shell --> D["Dashboard.jsx"]
    Shell --> L["ContentLibrary.jsx"]
    Shell --> C["ContentCalendar.jsx"]
    Shell --> A["Analytics.jsx"]
    Shell --> P["ModulePlaceholder.jsx\n(AI, Brands, Revenue, Settings)"]
    D -.-> DS["dashboardSelectors.js"]
    C -.-> CU["calendarUtils.js"]
    A -.-> AU["analyticsUtils.js"]
```

## Request path (current vs. future)

- **Current (local only):**
  1. **Client:** User submits a form in `ContentFormModal.jsx` or deletes via `ConfirmDeleteModal.jsx`.
  2. **Validation:** `validateContentForm()` checks required fields, length limits, and `YYYY-MM-DD` dates.
  3. **Storage:** `App.jsx` updates `contentItems` and calls `saveContentItems()` in `contentStorage.js`.
  4. **Feedback:** Success banner displays; all connected views recompute derived data via `useMemo`.
  5. **Failure handling:** Corrupt `localStorage` JSON falls back safely with a visible warning banner; empty `[]` is preserved without re-seeding.
- **Future backend API:** `TBD` — runtime, REST/RPC contract, auth middleware, database persistence, and retry rules await Phase 3–4 decisions (`OQ-05`, `OQ-06`).

## Module boundaries (`frontend/src/`)

| Path | Responsibility |
|---|---|
| `App.jsx` | Shared `contentItems`, `activePage`, `searchQuery`, and `notifications` state; CRUD handlers |
| `components/layout/` | `MainLayout.jsx`, `Sidebar.jsx`, `Topbar.jsx` (navigation chrome, search, popovers, mobile drawer) |
| `components/ui/` | Reusable primitives (`StatCard`, `StatusBadge`, `EmptyState`, `ContentFormModal`, `ConfirmDeleteModal`, `AnalyticsPreviewCard`, `ModulePlaceholder`) |
| `pages/` | `Dashboard.jsx`, `ContentLibrary.jsx`, `ContentCalendar.jsx`, `Analytics.jsx` |
| `data/` | `contentStorage.js` (persistence/validation), `contentLibraryData.js` (constants/seeds), `dashboardSelectors.js`, `calendarUtils.js`, `analyticsUtils.js`, `dashboardData.js` (demo-only non-content previews) |
| `styles/global.css` | CSS custom properties, layout, component styles, breakpoints (`1180px`, `960px`, `640px`) |

## Data model

### Currently implemented (local `contentItems` record)

| Entity | Primary key | Foreign keys | Constraints |
|---|---|---|---|
| `ContentItem` | `id` (UUID or fallback string) | None yet | `title` required (3–140 chars); `contentType`, `platform`, `status` validated against allowed lists; `scheduledDate` required (`YYYY-MM-DD`) when `status === 'Scheduled'` |

Additional fields: `description`, `caption`, `hashtags`, `createdAt`, `updatedAt` (ISO timestamps).

### Planned conceptual entities (`TBD` — no database schema exists)

A complete **17-entity conceptual/logical ERD** (Mermaid diagram, PK/FK/UK strategy, cardinalities, omitted-entity rationale, and `localStorage` migration path) is maintained in [ERD.md](ERD.md). At a high level:

- **Identity & access:** `USER`, `WORKSPACE`, `WORKSPACE_MEMBER` (single-user V1 vs. team roles `TBD`)
- **Platforms & content:** `CONTENT_PLATFORM`, `SOCIAL_ACCOUNT`, `CONTENT_ITEM` (evolves from current flat `localStorage` record), `CONTENT_TAG`, `CONTENT_TAG_MAP`
- **Alerts & external analytics:** `NOTIFICATION`, `ANALYTICS_SNAPSHOT` (strictly separated from workflow counts)
- **Business & AI (V2+):** `BRAND`, `COLLABORATION`, `COLLABORATION_DELIVERABLE`, `REVENUE_CATEGORY`, `REVENUE_ENTRY`, `EXPENSE_ENTRY`, `AI_GENERATION`

Because UI views talk to `contentStorage.js` as a single data boundary, replacing `localStorage` with future API calls mapped to this schema will remain isolated from page components.

## Security and future considerations

- **Current:** No authentication, server secrets, or external network calls. React escapes rendered text.
- **Future (`TBD`):** URL routing (`OQ-10`), server-side authZ per workspace, input validation, rate limiting for AI endpoints, encrypted token storage for social OAuth, and code-splitting Recharts if bundle size impacts load time.
