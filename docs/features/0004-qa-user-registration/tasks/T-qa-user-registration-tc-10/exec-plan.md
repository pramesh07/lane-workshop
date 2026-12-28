---
approved_by: ""
approved_at: ""
# planned_behaviors — machine-read count of RED→GREEN cycles (B-N). Leave empty to let
# lane infer from B-N labels below; SET it when an AC becomes a regression guard so
# `lane next` knows the remaining count (frontmatter edits need no re-approval).
planned_behaviors: ""
---
## Exec Plan — Task T-qa-user-registration-tc-10
> Authored during planning, before any code. ★GATE where this kind signs the plan — run `lane` and read the step: at `approve-plan` a DEV/SA approves via `lane approve` BEFORE any code (lane writes the stamp). When `lane` says there is no plan gate on this kind, this document is drafted and never signed, and the approved spec is what bounds it. Resolve all ambiguities first either way.

**Will build:** (mapped to each AC)
- STORYBOARD.md for TC-10: Corrected registration succeeds after a refusal; after its stamp, one automated API test at `qa-automation/tests/user-registration/tc-10-*.spec.ts`.
**Approach:** walk the frozen case once with `curl`, record it, then automate it from the case's Expected Result.
**Boundaries & mocks:** the database is MOCKED, as the owner decided: the API runs with `DATABASE_URL` set to a new SQLite file. The API itself is REAL. PostgreSQL-only behaviour is not covered here; the smoke check of 0003 covered it.
**Behaviors (TDD order):** none — a QA case has no TDD ledger.
**PR will contain:**
- The storyboard, the automated test and the QA report. No product code.
**Open questions / ambiguities:** (MUST be resolved before execution)
- None for exploring. Boot command: `uvicorn app.main:app --port 8120` from `backend/`, with `DATABASE_URL=sqlite:///<new file>`.
**Path:** L (lean, default)
**Escalation signals hit (≥2 → R):** none
**If overriding R→L:** n/a
- [x] Refactor pass done — not applicable to a QA case
