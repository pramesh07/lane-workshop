---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
# planned_behaviors — machine-read count of RED→GREEN cycles (B-N). Leave empty to let
# lane infer from B-N labels below; SET it when an AC becomes a regression guard so
# `lane next` knows the remaining count (frontmatter edits need no re-approval).
planned_behaviors: ""
approved_sha256: "4386973f69ad2ebfff92f499f01805973c9eda0d364058840b13c8b91f22b7e2"
---
## Exec Plan — Task T-csv-export-332oz7
> Authored during planning, before any code. ★GATE where this kind signs the plan — run `lane` and read the step: at `approve-plan` a DEV/SA approves via `lane approve` BEFORE any code (lane writes the stamp). When `lane` says there is no plan gate on this kind, this document is drafted and never signed, and the approved spec is what bounds it. Resolve all ambiguities first either way.

**Will build:** (mapped to each AC)
- AC-1: pytest as a backend development dependency (`backend/pyproject.toml`, `backend/uv.lock`) and one trivial test in `backend/tests/` that imports no database code.
- AC-2: Vitest, jsdom and React Testing Library as frontend development dependencies (`frontend/package.json`, lockfile), a `test` script, test configuration in `frontend/vite.config.ts` (keeping the `@/` alias), and one trivial test under `frontend/src/`.
- AC-3: two named runners in `.lane/lane.config`:
  - backend: root `backend`, command `uv run pytest`, setup `uv sync --locked`, ran-pattern `collected [1-9]`
  - frontend: root `frontend`, command `npx vitest run`, setup `npm ci`, ran-pattern `Tests +[0-9]+ (passed|failed)`
- `.gitignore` entry for `.pytest_cache/`; a "run tests" note in `README.md`; the test runners added to the Stack section of `docs/context/CONSTITUTION.md` is left to a later standalone PR (context docs are read-only during feature work).

**Approach:** add each runner with its own package manager, prove each passes on its trivial test, then prove both again from a fresh clone using only the setup commands.
**Boundaries & mocks:** (from the approved spec's Boundaries section) what's FAKED (network/external services, clock, randomness, filesystem) vs REAL. Each fake = an injected port. Boundaries non-empty ⇒ name the smoke AC that hits the real one in a realistic environment.
- None. This task touches no database, network or browser download; the story's smoke test belongs to the export tasks.
**Behaviors (TDD order):** none. The approved card is `Tests: N/A` (tooling). Order of work: backend runner, frontend runner, LANE configuration, fresh-clone check.
**PR will contain:**
- The files listed above. No product code.
**Open questions / ambiguities:** (MUST be resolved before execution)
- None.
**Path:** L (lean, default)
**Escalation signals hit (≥2 → R):** none
**If overriding R→L:** risk acknowledged here + SA co-signs Verification.
- [ ] Refactor pass done (on green; tests unchanged) — before PR
