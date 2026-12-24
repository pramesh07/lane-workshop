---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-24"
# planned_behaviors — machine-read count of RED→GREEN cycles (B-N). Leave empty to let
# lane infer from B-N labels below; SET it when an AC becomes a regression guard so
# `lane next` knows the remaining count (frontmatter edits need no re-approval).
planned_behaviors: "2"
approved_sha256: "c33df776df6d56de514d4ec8f784e1cf40e10ee33007265ae28b224a95d4f227"
---
## Exec Plan — Task T-csv-export-k0iq8i
> Authored during planning, before any code. ★GATE where this kind signs the plan — run `lane` and read the step: at `approve-plan` a DEV/SA approves via `lane approve` BEFORE any code (lane writes the stamp). When `lane` says there is no plan gate on this kind, this document is drafted and never signed, and the approved spec is what bounds it. Resolve all ambiguities first either way.

**Will build:** (mapped to each AC)
- AC-1: the file starts with a UTF-8 byte-order mark. CRLF row endings and RFC 4180 quoting already come from Python's `csv` writer; tests now pin them.
- AC-3: a title or description beginning with `=`, `+`, `-`, `@`, tab or carriage return gets a leading `'` in the file only.
- AC-2, AC-4: no new code expected; guard tests for special characters, non-English text and long text.
**Approach:** both changes go in `backend/app/csv_export.py`. The router, `crud` and the stored task are not touched.
**Boundaries & mocks:** (from the approved spec's Boundaries section) what's FAKED (network/external services, clock, randomness, filesystem) vs REAL. Each fake = an injected port. Boundaries non-empty ⇒ name the smoke AC that hits the real one in a realistic environment.
- Database: FAKED in tests the same way as the existing export tests (session dependency and `crud.get_tasks` replaced).
- Spreadsheet application (Excel, Google Sheets): not automated. REAL in AC-5.
**Behaviors (TDD order):** B-1 first (tracer bullet), then B-2
- B-1 (AC-1): through the endpoint, the response bytes start with the byte-order mark, rows end in CRLF, and a value with a comma or quote is quoted with inner quotes doubled.
- B-2 (AC-3): each of the six leading characters, in title and in description, is prefixed with `'`; other values are unchanged and the task objects are not modified.
- Guards, not RED/GREEN cycles (`lane red --regression`), because they should pass as soon as written: AC-2 (read back exactly as stored) and AC-4 (long text, over 32,767 characters, not truncated).
- AC-5 [e2e]: not a RED/GREEN cycle. Manual smoke check: export from the running app with a real database, open the file in Excel or Google Sheets, record the result in verification.
**PR will contain:**
- The change to `csv_export.py` and the new tests in `backend/tests/`.
**Open questions / ambiguities:** (MUST be resolved before execution)
- AC-5 needs a person to open the file in a spreadsheet. Proposed: the agent produces the file from the running app; the owner opens it and reports the result before signing verification.
**Path:** L (lean, default)
**Escalation signals hit (≥2 → R):** 1 (security: spreadsheet formula injection)
**If overriding R→L:** risk acknowledged here + SA co-signs Verification.
- [ ] Refactor pass done (on green; tests unchanged) — before PR
