# Best Practices & Conventions — Creovate

Practical engineering conventions aligned with the current repository. Rules for AI assistants also live in [../AGENTS.md](../AGENTS.md).

## 1. Naming Conventions

- **React components & pages:** `PascalCase.jsx` matching the default export name (e.g., `StatCard.jsx`, `Dashboard.jsx`).
- **Utilities, data, and config modules:** `camelCase.js` (e.g., `dashboardData.js`).
- **Assets:** `kebab-case` (e.g., `creovate-logo.svg`, `favicon.svg`).
- **CSS classes & variables:** `kebab-case`; reusable tokens prefixed with `--color-`, `--radius-`, `--shadow-`, `--status-`, etc.
- **Constants:** `UPPER_SNAKE_CASE` for exported static arrays/maps (e.g., `DASHBOARD_STATS`, `NAV_GROUPS`).
- **Requirement & decision IDs:** `FR-###` (requirements), `OQ-##` (open questions), `ADR-###` (decisions).

## 2. Component Organization

- `frontend/src/components/layout/` — App chrome and structural layout (`MainLayout`, `Sidebar`, `Topbar`).
- `frontend/src/components/ui/` — Small, focused, reusable UI primitives (`StatCard`, `StatusBadge`, `EmptyState`, etc.). Avoid adding a duplicate `common/` folder alongside `ui/`.
- `frontend/src/pages/` — Top-level views corresponding to sidebar modules.
- `frontend/src/data/` — Static demo fixtures (clearly commented as demo-only).
- Keep components concise and single-purpose; extract shared logic only when genuinely reused.

## 3. JavaScript Conventions

- **JavaScript only** (`.js` / `.jsx`, ES modules); do not add TypeScript without an approved ADR.
- Use functional components and React hooks.
- Prefer derived values via `useMemo` or plain computation over redundant duplicated state.
- Avoid unused imports, dead code, and speculative abstractions.
- Linter/formatter config (ESLint/Prettier): **`TBD`** — follow existing 2-space indentation, single quotes, and trailing semicolons until configured.

## 4. CSS Conventions

- Reuse CSS custom properties defined at `:root` in `frontend/src/styles/global.css` instead of duplicating hex values.
- Prefer subtle borders (`1px solid var(--color-border)`), restrained shadows, and purposeful transitions; avoid excessive gradients and noisy animations.
- Add `min-width: 0` on flex/grid children containing tables, text, or charts to prevent horizontal overflow.
- Keep desktop-first breakpoints consistent (`1180px`, `960px`, `640px`) unless a clear need arises.

## 5. Error Handling

- Handle missing/empty data gracefully with [EmptyState.jsx](../frontend/src/components/ui/EmptyState.jsx) instead of blank panels.
- Keep demo/placeholder states transparent — never disguise mock data as live API responses.
- When backend/API calls are introduced (`TBD`), define consistent error states, loading states, and user-safe error messages without leaking stack traces or secrets.

## 6. Accessibility

- Use semantic HTML (`<header>`, `<aside>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<table>` with `scope="col"`).
- Provide `aria-label`, `aria-current="page"`, `aria-expanded`, `aria-pressed`, and `role="status"` / `role="menu"` / `role="dialog"` where appropriate.
- Keep interactive controls keyboard-accessible (native `<button>`, visible `:focus-visible` outlines, `Escape` closes drawers/popovers, `Ctrl`/`Cmd+K` focuses search).
- Mark decorative icons/dots with `aria-hidden="true"`.
- Formal WCAG conformance target: `TBD` (aim for AA contrast and keyboard operability).

## 7. Responsive Design

- Verify UI changes at minimum on:
  - **Desktop:** `1440×900`
  - **Tablet:** `768×1024`
  - **Mobile:** `390×844`
- Confirm `document.documentElement.scrollWidth <= window.innerWidth` (`0px` horizontal overflow).
- Wide tables must scroll inside a wrapper (`.table-scroll`), never widen the page viewport.
- Floating popovers/dropdowns on narrow mobile viewports must remain inside screen margins.

## 8. Security Practices

- Never hardcode API keys, tokens, credentials, or private URLs in frontend code or Git.
- Keep `.env*` files gitignored (already configured in `.gitignore`).
- Validate and sanitize user inputs on both client and server once backend endpoints exist (`TBD`).
- Enforce authorization server-side for every workspace resource once authentication exists (`TBD`).
- Audit any new dependency for necessity, maintenance status, and license before installing.

## 9. Git Workflow

- **Current status:** No Git repository is initialized yet (`.git` absent).
- Once initialized (`TBD`):
  - Use concise Conventional Commit messages (e.g., `feat: ...`, `fix: ...`, `docs: ...`).
  - Keep commits focused and small.
  - Never commit `node_modules/`, `dist/`, or local `.env` files.
  - AI agents must **never** commit or push without explicit permission.

## 10. Testing Expectations

- **Automated tests:** Not configured yet (`TBD`).
- **Minimum check for every frontend change today:**
  1. Run `npm run build` inside `frontend/` and confirm zero errors.
  2. Manually or via browser automation verify affected flows, console errors, network 4xx/5xx responses, and responsive viewports (`1440×900`, `768×1024`, `390×844`).
  3. Report honestly which checks ran vs. were skipped/blocked.

## 11. Documentation Practices

- Keep each document focused on its single purpose; cross-link instead of copying paragraphs.
- Label unconfirmed decisions clearly as `Proposed` or `TBD`.
- Never claim planned features are implemented.
- Update [PROGRESS.md](PROGRESS.md) and [DECISIONS.md](DECISIONS.md) whenever milestones or architectural choices change.
