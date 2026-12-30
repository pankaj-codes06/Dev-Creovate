# Technology Stack — Creovate

This document records the **currently verified** technology stack from [frontend/package.json](../frontend/package.json) and clearly marks all unselected layers (including [backend/package.json](../backend/package.json)) as `TBD`. Do not install packages or change the stack without updating [DECISIONS.md](DECISIONS.md).

## 1. Currently Verified Stack (Installed)

### Runtime & Core Platform
| Technology | Version / Notes | Purpose |
|---|---|---|
| **JavaScript (ES Modules)** | `"type": "module"` in `frontend/package.json` & `backend/package.json` | Sole application language (no TypeScript; see [DECISIONS.md](DECISIONS.md)) |
| **CSS3** | Custom properties in `frontend/src/styles/global.css` | Design system, layout, responsive breakpoints, accessibility states |
| **HTML5** | `frontend/index.html` | Document shell, viewport metadata, Inter Google Font link, favicon |
| **Node.js / npm** | Local environment (`v26.7.0` / `11.19.0` observed) | Package management and Vite build/dev scripts (`minimum required version TBD`) |

### Frontend Production Dependencies (`frontend/package.json`)
| Package | Declared Version | Purpose |
|---|---|---|
| `react` | `^19.3.1` | Component model, hooks, UI state management |
| `react-dom` | `^19.3.1` | DOM rendering (`createRoot`) |
| `lucide-react` | `^1.96.0` | Consistent UI icon library |
| `recharts` | `^3.11.3` | Responsive chart rendering (`Views Overview` area chart preview) |

### Frontend Development Dependencies (`frontend/package.json`)
| Package | Declared Version | Purpose |
|---|---|---|
| `vite` | `^8.4.6` | Local dev server, HMR, production bundling (`frontend/dist/`) |
| `@vitejs/plugin-react` | `^6.4.0` | React Fast Refresh and JSX transformation |

### Verified External Asset
- **Inter font** loaded via Google Fonts stylesheet in `frontend/index.html` (with local system sans-serif fallback stack in `frontend/src/styles/global.css`).

## 2. Installed vs. Planned / Missing Decisions

| Layer | Current Status | Selection |
|---|---|---|
| Frontend UI & Build | Installed & Verified | React + JavaScript + Vite + CSS3 |
| Icons & Charts | Installed & Verified | Lucide React + Recharts |
| Client-side URL Routing | Not installed | `TBD` |
| State Management / Server Cache | Not installed (React state only) | `TBD` (keep simple unless needed) |
| Linting & Formatting (e.g., ESLint / Prettier) | Not installed | `TBD` |
| Automated Testing (unit / integration / E2E) | Not installed | `TBD` |
| Backend Runtime / Framework | Not installed | `TBD` |
| Database / Persistence | Not installed | `TBD` |
| Authentication & Authorization | Not installed | `TBD` |
| AI / LLM Service | Not integrated | `TBD` |
| Social Platform APIs | Not integrated | `TBD` |
| Email / Notifications Service | Not integrated | `TBD` |
| Payment / Invoicing Service | Not integrated | `TBD` |
| Hosting & Deployment Platform | Not configured | `TBD` |
| CI/CD & Error Monitoring | Not configured | `TBD` |

## 3. Known Technical Notes

- **Vite chunk notice:** `npm run build` completes cleanly (~250ms) with Vite's informational warning that the single JS chunk exceeds 500 kB (`~663 kB` minified / `~195 kB` gzip) because React and Recharts are bundled together. Code-splitting is deferred until needed.
- **No `.env` or secret configuration exists yet** because no external services are connected.
- **Browser QA tooling:** Automated headless Chrome CDP verification was run externally without adding Playwright/Puppeteer to `frontend/package.json`. A permanent testing stack is `TBD`.

## 4. Next Decisions Required

Before selecting backend, database, auth, AI, or hosting technologies, resolve the open product/budget questions in [REQUIREMENTS.md](REQUIREMENTS.md) (especially OQ-01, OQ-04, OQ-05, OQ-06) and complete **Phase 3: Technology Investigation** in [ROADMAP.md](ROADMAP.md).
