# Instructions for coding assistants

Read [README.md](README.md), [AI_CONTEXT.md](AI_CONTEXT.md), [docs/PROGRESS.md](docs/PROGRESS.md), and the relevant design documents before editing. Inspect existing files first. If instructions conflict, explain the conflict and ask for clarification.

## Rules

- **Plan before large edits.** Explain which files will change, why, and any risks before modifying code. Stay strictly within the requested scope.
- **JavaScript only.** Write `.js` and `.jsx` files inside `frontend/src/`. Do not introduce TypeScript without an accepted decision in [docs/DECISIONS.md](docs/DECISIONS.md).
- **Preserve working code and conventions.** Follow the existing folder boundaries and CSS custom properties in `frontend/src/styles/global.css`. Avoid duplicate folders (for example, keep `components/ui/` only) and do not overwrite unrelated work.
- **No unapproved dependencies or stack changes.** Check [docs/TECH_STACK.md](docs/TECH_STACK.md) before proposing any package or backend/database choice.
- **Do not invent requirements or fake live data.** Leave unresolved product decisions marked `TBD`. Keep demo data visually labeled as demo data.
- **Protect secrets and Git history.** Never include credentials or personal data in code or examples. Never commit, push, force-push, or run destructive Git commands without explicit permission.
- **Verify honestly.** Run relevant checks after changes and report exact results, changed files, and anything untested.
- **Keep docs synchronized.** Update [docs/PROGRESS.md](docs/PROGRESS.md), [docs/DECISIONS.md](docs/DECISIONS.md), or [AI_CONTEXT.md](AI_CONTEXT.md) when verified status or decisions change.

## Project-specific checks

Run inside `frontend/`:

```sh
npm run build   # verified production build
npm run dev     # local dev server (check UI at 1440x900, 768x1024, 390x844)
```

Lint and automated test scripts are not configured yet (`TBD`).
