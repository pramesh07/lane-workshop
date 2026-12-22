# Engineering Constitution — TODO Board

> Human-maintained. No frontmatter baseline — update when conventions change, review when onboarding.

## Stack
**Backend** (`backend/pyproject.toml`, versions pinned exactly, managed with `uv`)
- Runtime: Python 3.12 or newer
- Framework: FastAPI 0.115, Pydantic 2, pydantic-settings, uvicorn
- DB: PostgreSQL 16 through SQLAlchemy 2.0 (synchronous) and psycopg2

**Frontend** (`frontend/package.json`, managed with `npm`)
- Language: TypeScript 6, React 19, built with Vite 8
- UI: Tailwind CSS 4, shadcn/ui ("base-nova" style, built on Base UI), lucide-react icons, sonner toasts
- Drag and drop: dnd-kit
- Checks: `npm run build` (type check and build), `npm run lint` (oxlint)

**Test runner:** none yet in either tier; the repo has no tests.

## Conventions
1. Backend queries use SQLAlchemy 2.0 style (`select`, `Mapped`, `mapped_column`) — NOT: `db.query(...)` or `Column(...)` attributes.
2. Route handlers and database code are synchronous — NOT: `async def` handlers calling the synchronous session.
3. Database access goes in `crud.py` — NOT: queries or `commit()` inside a router.
4. Partial updates apply `model_dump(exclude_unset=True)` — NOT: overwriting every field, which erases values the client did not send.
5. API fields are `snake_case` on both sides; `frontend/src/types.ts` mirrors `schemas.py` — NOT: renaming to camelCase in the client.
6. HTTP calls are added to the `api` object in `lib/api.ts` — NOT: `fetch` in a component or hook.
7. Failed mutations show a toast from `useTasks` — NOT: a silent failure or `console.log` only.
8. Frontend imports use the `@/` alias — NOT: `../../lib/utils`. (`main.tsx` imports its siblings relatively.)
9. Type-only imports are marked `type` — NOT: a plain import of an interface (`verbatimModuleSyntax`).
10. Fixed value sets are `as const` arrays with derived types — NOT: a TypeScript `enum` (`erasableSyntaxOnly`).
11. Components are named function exports in kebab-case files — NOT: `TaskCard.tsx` with a default export. (`App.tsx` is the exception.)
12. Primitives come from `components/ui` — NOT: hand-rolled dialogs or buttons.
13. Settings come from the `settings` object in `config.py` — NOT: `os.environ` in application code.

## Hard Rules
- Never assume a model change reaches an existing database: startup runs `create_all`, which creates missing tables only and there are no migrations. A new column or enum value needs a manual schema step or a migration tool.
- A new or renamed status must change `TaskStatus` in `models.py`, `TASK_STATUSES` and `STATUS_LABELS` in `types.ts`, `COLUMN_ACCENTS` in `column.tsx`, and the existing database enum.
- Never make `position` an integer or renumber it casually: drag-and-drop relies on fractional values between neighbours.
- Never commit `.env` files; add new variables to the matching `.env.example`.
- Do not remove the `postgres_data` volume (`docker compose down -v`) without meaning to destroy all tasks.

## File Organization
- `backend/app/main.py` → app setup, CORS, router registration, health check
- `backend/app/routers/` → HTTP endpoints, one module per resource
- `backend/app/crud.py` → database operations
- `backend/app/models.py` / `schemas.py` → tables / API shapes
- `backend/app/config.py` / `database.py` → settings / engine and session
- `frontend/src/components/` → app components; `components/ui/` → shadcn primitives
- `frontend/src/hooks/` → state and data hooks
- `frontend/src/lib/` → API client and utilities
- `frontend/src/types.ts` → shared types and status labels
- `docs/` → LANE artifacts (specs, tasks, context, ADRs)
