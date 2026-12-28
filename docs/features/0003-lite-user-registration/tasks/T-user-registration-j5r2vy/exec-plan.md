---
approved_by: ""
approved_at: ""
# planned_behaviors — machine-read count of RED→GREEN cycles (B-N). Leave empty to let
# lane infer from B-N labels below; SET it when an AC becomes a regression guard so
# `lane next` knows the remaining count (frontmatter edits need no re-approval).
planned_behaviors: "7"
---
## Exec Plan — Task T-user-registration-j5r2vy
> Authored during planning, before any code. ★GATE where this kind signs the plan — run `lane` and read the step: at `approve-plan` a DEV/SA approves via `lane approve` BEFORE any code (lane writes the stamp). When `lane` says there is no plan gate on this kind, this document is drafted and never signed, and the approved spec is what bounds it. Resolve all ambiguities first either way.

**Will build:** (mapped to each AC)
- AC-1: a `User` table, request and reply shapes, a password-hashing module, a create operation in `crud.py`, and `POST /api/users` in a new `routers/users.py`, registered in `main.py`.
- AC-2: an insert skipped because the email exists becomes a domain error in `crud.py`, which the router turns into 409.
- AC-3: field rules on the request shape.
- AC-4: the users router removes submitted values from its own 422 replies only.
- AC-5: covered in the B-1, B-2 and B-4 tests; database errors no longer print statement parameters, which would include the hash.
**Approach:** routers, crud, models layering as for tasks. The database's unique rule is the only duplicate check, so there is no gap between checking and saving.
**Boundaries & mocks:** (from the approved spec's Boundaries section) what's FAKED (network/external services, clock, randomness, filesystem) vs REAL. Each fake = an injected port. Boundaries non-empty ⇒ name the smoke AC that hits the real one in a realistic environment.
- PostgreSQL: replaced in tests by an in-memory SQLite database through the session dependency, so the unique rule really runs. REAL in AC-7.
**Behaviors (TDD order):** B-1 first (tracer bullet), then B-2, B-3, B-4, B-5, B-6, B-7
- B-1 (AC-1): register an account, with the password hashed.
- B-2 (AC-2): duplicate email refused.
- B-3 (AC-3): invalid input refused.
- B-4 (AC-4): refusals do not repeat submitted values.
- B-5 (AC-5): a duplicate is refused without a database error. Added after the smoke check showed PostgreSQL logging the failed insert, hash included.
- B-6 (AC-2): letter case is ignored for Greek sigma too. Added after the review.
- B-7 (AC-1, AC-2): the sigma rule leaves the domain alone. Added after the second review.
- AC-7 [e2e]: not a RED/GREEN cycle. Smoke check on the running app against PostgreSQL; result recorded in verification.
**PR will contain:**
- The above with tests, two pinned backend dependencies (password hashing, email format checking) and the new row in the README's API table.
**Open questions / ambiguities:** (MUST be resolved before execution)
- None. `docs/context/` is human-maintained, so its "no accounts" statements are reported at handoff, not edited here.
**Path:** L (lean, default)
**Escalation signals hit (≥2 → R):** security (1)
**If overriding R→L:** n/a
- [x] Refactor pass done (nothing needed changing) (on green; tests unchanged) — before PR
