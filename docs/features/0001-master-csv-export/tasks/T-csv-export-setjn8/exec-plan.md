---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
# planned_behaviors — machine-read count of RED→GREEN cycles (B-N). Leave empty to let
# lane infer from B-N labels below; SET it when an AC becomes a regression guard so
# `lane next` knows the remaining count (frontmatter edits need no re-approval).
planned_behaviors: "3"
approved_sha256: "defab3896badcac0010e6416bb5f688839ca285e3fe4f5af1ff909d7996891a0"
---
## Exec Plan — Task T-csv-export-setjn8
> Authored during planning, before any code. ★GATE where this kind signs the plan — run `lane` and read the step: at `approve-plan` a DEV/SA approves via `lane approve` BEFORE any code (lane writes the stamp). When `lane` says there is no plan gate on this kind, this document is drafted and never signed, and the approved spec is what bounds it. Resolve all ambiguities first either way.

**Will build:** (mapped to each AC)
- AC-1, AC-4: route `GET /api/tasks/export` in `backend/app/routers/tasks.py`, declared before `/{task_id}` so "export" is not parsed as an id.
- AC-2, AC-3: a new module `backend/app/csv_export.py` that turns a list of tasks into CSV text (status names, UTC dates, ordering). No HTTP and no database in it.
- `httpx` added as a backend development dependency (needed by the framework's test client).
**Approach:** the router reads tasks through the existing `crud.get_tasks` and hands them to the CSV module, keeping the router, crud, models layering.
**Boundaries & mocks:** (from the approved spec's Boundaries section) what's FAKED (network/external services, clock, randomness, filesystem) vs REAL. Each fake = an injected port. Boundaries non-empty ⇒ name the smoke AC that hits the real one in a realistic environment.
- Database: FAKED in tests by overriding the session dependency and the task read; tests need no running database. REAL in AC-5.
- Browser download: not part of this task.
**Behaviors (TDD order):** B-1 first (tracer bullet), then B-2, B-3
- B-1 (AC-1, AC-4): empty board returns 200, the headers and the header row only.
- B-2 (AC-2): one row per task with the specified values.
- B-3 (AC-3): ordering, including ties.
- AC-5 [e2e]: not a RED/GREEN cycle. Smoke check by requesting the endpoint on the app running with a real database (`docker compose up`); result recorded in verification.
**PR will contain:**
- The route, the CSV module, their tests, the dev dependency, and the new row in the API table in `README.md`.
**Open questions / ambiguities:** (MUST be resolved before execution)
- None. Byte-order mark, row-ending and quoting guarantees and formula protection belong to T-csv-export-k0iq8i; until it lands the file is not formula-safe.
**Path:** L (lean, default)
**Escalation signals hit (≥2 → R):** none
**If overriding R→L:** risk acknowledged here + SA co-signs Verification.
- [ ] Refactor pass done (on green; tests unchanged) — before PR
