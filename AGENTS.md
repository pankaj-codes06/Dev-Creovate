# AGENTS.md — Rules for AI Coding Agents

Every AI assistant working in the **Creovate** repository must follow these rules.

## Core Principles

1. **Inspect before editing.** Read the relevant files (`frontend/package.json` / `backend/package.json`, affected components, styles, and relevant docs in `docs/`) before proposing or making changes. Never assume a file, dependency, or feature exists without checking.
2. **Follow the existing architecture.** Respect the layout/UI/page/data/styles organization documented in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and conventions in [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md).
3. **Use JavaScript, not TypeScript.** Write `.js` and `.jsx` files only. Do not add TypeScript configs, `.ts`/`.tsx` files, or type-checking tooling unless the project owner explicitly updates [docs/DECISIONS.md](docs/DECISIONS.md).
4. **Write readable, maintainable code.** Prefer clear component names, small focused modules, semantic HTML, and existing CSS custom properties in `frontend/src/styles/global.css`. Avoid overengineering.
5. **Avoid unnecessary dependencies.** Do not install or upgrade packages without explaining why they are needed and getting explicit approval. Check [docs/TECH_STACK.md](docs/TECH_STACK.md) first.
6. **Preserve existing functionality.** Do not delete, refactor away, or overwrite working code or behavior without explicit approval.
7. **Do not invent requirements or decisions.** If product scope, business rules, backend stack, or API contracts are `TBD`, mark them `TBD` and ask before implementing. Never present demo data as real/live data.
8. **Explain planned changes before implementation.** For non-trivial changes, summarize which files will change, why, and any risks before editing files.
9. **Test and verify before reporting completion.** Run the relevant checks (at minimum `npm run build` for frontend changes, plus browser/responsive checks when UI changes). Report actual observed results honestly — never claim untested checks passed.
10. **Never commit or push without explicit permission.** Do not run `git commit`, `git push`, `git reset --hard`, or initialize a repo unless explicitly asked.
11. **Keep documentation updated.** When a decision, dependency, architecture boundary, milestone, or limitation changes, update the matching file (`README.md`, `AI_CONTEXT.md`, or `docs/*`) in the same task.

## Documentation References

- Project overview and setup: [README.md](README.md)
- Agent context snapshot: [AI_CONTEXT.md](AI_CONTEXT.md)
- Requirements & open questions: [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- Architecture boundaries: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Verified stack & dependencies: [docs/TECH_STACK.md](docs/TECH_STACK.md)
- Coding & QA standards: [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md)
- Confirmed decisions (ADRs): [docs/DECISIONS.md](docs/DECISIONS.md)
- Delivery phases: [docs/ROADMAP.md](docs/ROADMAP.md)
- Current progress & limitations: [docs/PROGRESS.md](docs/PROGRESS.md)

## Quick Prohibitions

- Do **not** build backend, database, auth, AI, social, or payment integrations until confirmed in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md), [docs/TECH_STACK.md](docs/TECH_STACK.md), and [docs/DECISIONS.md](docs/DECISIONS.md).
- Do **not** silently alter the brand palette, typography, or layout without approval.
- Do **not** introduce duplicate documentation — link to the canonical source of truth instead.
