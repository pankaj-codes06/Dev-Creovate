# Engineering practices

- **Naming and modules:** Components/pages in `PascalCase.jsx` (e.g., `ContentLibrary.jsx`), pure helpers/data in `camelCase.js` (e.g., `analyticsUtils.js`, `calendarUtils.js`), assets in `kebab-case` (e.g., `creovate-logo.svg`), constants in `UPPER_SNAKE_CASE`, CSS tokens in `kebab-case` (`--color-violet`).
- **Folder boundaries:** Keep shared layout in `frontend/src/components/layout/`, reusable UI primitives in `frontend/src/components/ui/` (avoid duplicate `common/`), screens in `frontend/src/pages/`, and persistence/pure calculations in `frontend/src/data/`.
- **JavaScript & CSS:** ES Modules (`.js`/`.jsx`, no TypeScript). Reuse `:root` tokens in `frontend/src/styles/global.css`; add `min-width: 0` on flex/grid children holding tables or charts; keep `.table-scroll` around wide tables.
- **Dates:** Parse and format `YYYY-MM-DD` values using local calendar parts (`isValidIsoDate`, `toDateKey` in `calendarUtils.js`) to prevent UTC day shifts.
- **UI states & honesty:** Handle loading, empty, invalid-input, and corrupt-storage states cleanly. Keep sample/demo metrics visually labeled as demo data.
- **Security:** Keep credentials and `.env*` files outside Git. Once a backend exists, validate inputs and enforce workspace authorization on the server.
- **Accessibility:** Use semantic landmarks, native `<button>` controls, visible `:focus-visible` rings, `aria-*` labels, and `Escape` closing for overlays/modals.
- **Testing:** For every UI change, verify success paths, invalid input, empty states, console/network errors, and responsive layouts (`1440×900`, `768×1024`, `390×844`).
- **Git hygiene:** Use concise Conventional Commits (`feat:`, `fix:`, `docs:`). Review staged files and never commit `node_modules/`, `dist/`, or `.env*`. AI agents must not commit or push without explicit permission.

## Verification

Verified commands (run inside `frontend/`):

```sh
npm run build   # production build into frontend/dist/
npm run dev     # local dev server for manual/browser QA
npm run preview # preview built output
```

Automated linting, formatting, and unit/E2E test scripts are not yet configured (`TBD`).
