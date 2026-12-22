---
adr-baseline: 1
version: 1
last-updated: 2026-12-22
---

# Architecture — TODO Board

## System Context
```mermaid
graph TD
  user[User in a browser] --> fe[Frontend: React single-page app]
  fe -->|JSON over HTTP, /api/tasks| be[Backend: FastAPI]
  be -->|SQLAlchemy + psycopg2| db[(PostgreSQL)]
```

No other external services.

## Containers
Defined in `docker-compose.yml`.

| Service | Tech | Port (host to container) | Notes |
|---|---|---|---|
| `frontend` | Vite dev server, React, TypeScript | 5174 to 5173 | `VITE_API_URL` points the browser at the backend. |
| `backend` | Python 3.12, FastAPI, uvicorn with reload | 8000 to 8000 | Reads `DATABASE_URL` and `CORS_ORIGINS`. Waits for a healthy `db`. |
| `db` | PostgreSQL 16 | 5435 to 5432 | Data kept in the `postgres_data` volume. |

Both Dockerfiles start development servers; the repo has no production build or deployment setup, and no CI.

Running without Docker: `make run` starts backend (port 8000) and frontend (port 5173).

### API
| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | `/api/tasks` | List all tasks, ordered by status then position | 200 |
| POST | `/api/tasks` | Create; server assigns position at the end of the column | 201 |
| GET | `/api/tasks/{id}` | Read one | 200 |
| PUT | `/api/tasks/{id}` | Partial update: only fields sent are changed | 200 |
| PATCH | `/api/tasks/{id}/move` | Set status and position | 200 |
| DELETE | `/api/tasks/{id}` | Delete | 204 |
| GET | `/api/health` | Health check | 200 |

A missing task returns 404 with `detail: "Task not found"`. Invalid input returns FastAPI's 422.

### Data
One table, `tasks` (`backend/app/models.py`): UUID `id`, `title` String(200), nullable `description` Text, `status` as the database enum `task_status`, float `position`, `created_at`, `updated_at`.

## Boundary Rules
- Backend layering is one-way: `routers/` then `crud.py` then `models.py`. Routers handle HTTP and call `crud`; only `crud.py` queries or commits.
- `crud.py` knows nothing about HTTP; "not found" is turned into 404 in the router.
- Request and response shapes are Pydantic models in `schemas.py`; routes declare `response_model`.
- The database session is injected per request with `Depends(get_db)`.
- Only `frontend/src/lib/api.ts` calls `fetch`.
- Task state lives in the `useTasks` hook; components get data and callbacks from it, through `Board`, and do not call the API.
- Position is assigned by the server on create and computed by the client on drag (midpoint between neighbours, or one below/above the end), in `board.tsx`. The server stores what it is given. There is no rebalancing.
- There is no identity flow: no request is authenticated. CORS limits which browser origins may call the API; it is not access control.

## Governing ADRs
- [ADR-0001 — Record architecture decisions](../adr/0001-record-architecture-decisions.md)
<!-- add links as ADRs are written -->
