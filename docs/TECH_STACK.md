# Technology choices

Verified against [frontend/package.json](../frontend/package.json) and [backend/package.json](../backend/package.json). All unselected layers remain `TBD`.

| Layer | Requirement | Options | Choice | Trade-off |
|---|---|---|---|---|
| Language | Accessible for solo developer | JavaScript vs. TypeScript | **JavaScript (ES Modules)** | Zero type-check overhead; less compile-time safety ([D02](DECISIONS.md)) |
| Frontend UI | Component-based SPA | React vs. Vue / Svelte | **React `^19.3.1` + React DOM `^19.3.1`** | Large ecosystem; requires discipline to keep state simple |
| Build tool | Fast dev HMR & bundling | Vite vs. Webpack | **Vite `^8.4.6` + `@vitejs/plugin-react` `^6.4.0`** | Fast builds (~320ms); single chunk warning with Recharts |
| Styling | Clean responsive SaaS UI | Plain CSS3 vs. Tailwind / CSS-in-JS | **CSS3 custom properties** (`frontend/src/styles/global.css`) | Zero extra deps; manual class naming |
| Icons | Crisp consistent UI icons | Lucide React vs. Heroicons / custom SVGs | **Lucide React `^1.96.0`** | Tree-shakable and uniform stroke weight |
| Charts | Interactive workflow & demo charts | Recharts vs. Chart.js / SVG | **Recharts `^3.11.3`** | React-native declarative charts; larger JS bundle (~770 kB min / ~221 kB gzip) |
| Local persistence | Prototype persistence without DB | `localStorage` vs. in-memory only | **Browser `localStorage`** | Survives reloads; single-browser only, no auth/sync |
| URL routing | Deep links & browser history | React Router vs. `useState` | **`useState` (prototype); routing `TBD`** | Zero extra dep for now; reloads reset to Overview (`OQ-10`) |
| Backend | API, auth, persistence | Custom server vs. BaaS | **`TBD`** | Awaiting `OQ-05` & `OQ-06` |
| Database | Relational or document storage | Postgres / SQLite / Mongo / BaaS | **`TBD`** | Awaiting backend choice |
| Auth | Account & workspace isolation | Managed auth vs. self-hosted | **`TBD`** | Awaiting backend choice |
| AI / Social / Email / Payments | External services | Direct APIs vs. defer | **Deferred / `TBD`** | Cost, review approvals, and privacy risks |
| Lint / Format / Testing | Regression safety | ESLint, Prettier, Vitest/Playwright | **`TBD`** | Not installed yet |
| Hosting / CI | Deployment | Static host / PaaS / containers | **`TBD`** | Awaiting budget confirmation (`OQ-06`) |

## Evidence

- **Production build:** `npm --prefix frontend run build` succeeds in `~321ms` (`frontend/dist/`).
- **Local environment observed:** Node `v26.7.0`, npm `11.19.0` (minimum required version `TBD`).
- **Browser QA:** External headless Chrome CDP scripts verified all implemented frontend modules (`Overview`, `Content Library`, `Content Calendar`, `Analytics`) without adding Playwright/Puppeteer to `frontend/package.json`.
- **Reconsider when:** Adding server persistence, multi-user accounts, URL routing, or when single-bundle size impacts page load (`code-split Recharts`).
