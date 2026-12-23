---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-23"
approved_sha256: "523aa89dcabaa55661b4e7e6e9ba9ad409494b92f731a2aec1f2eef514911579"
---
## Verification — Task T-csv-export-setjn8 — 2026-12-22
> Critic anchored to the frozen story snapshot (the external spec — `snapshot-TSD.md`), NOT to the code. ★GATE: owner confirms/dismisses every flag.

✅ **Conformant:** items matching spec
- Route, status, headers, header row, one row per task, ordering and ties, status names, UTC date format, empty cell, header-only empty board, existing endpoints unchanged, no writes.
⚠️ **Divergent:** deviation + severity (shallow/deep)
- No behaviour divergence found.
🚨 **Suspected hallucination:** flag for human (false positives expected — do NOT reject PR on this alone)
- None. The `httpx` dev dependency and the README row are expected by the plan.
❌ **Missing:** acceptance criteria not addressed
- None for this task's acceptance criteria. The Export button, toast and download belong to T-csv-export-0rdm6z.
- Test gaps (shallow): no test with commas, quotes, line breaks or non-English text (planned in T-csv-export-k0iq8i, AC-2); the real database query is never exercised by a test.
- Until T-csv-export-k0iq8i lands, the file has no formula protection and no byte-order mark.

**Smoke (AC-5), 2026-12-22:** this branch's backend on port 8011 against a temporary Postgres 16 container. `GET /api/tasks/export` returned 200 with the specified headers; header row only when empty, then two seeded tasks in board order. Local run, not staging; not opened in a spreadsheet.

**TDD cycle log:**
| Behavior | RED ✅ | GREEN ✅ | Test = behavior not impl | Public interface only | Mocks @ boundary only |
|----------|--------|---------|--------------------------|----------------------|----------------------|
| B-1 | ✅ | ✅ | ✅ | ✅ | see first checkbox |
| B-2 | ✅ | ✅ | ✅ | ✅ | see first checkbox |
| B-3 | ✅ | ✅ | ✅ | ✅ | see first checkbox |

**Critic checklist:** (checkboxes — `done` only enforces checkboxes; resolve each)
- [x] Mocks only at boundaries — no asserts on internal collaborators / call-counts — ACCEPTED by owner instruction, 2026-12-23: no call-count asserts, but tests replace `crud.get_tasks`, which sits above the database boundary. The approved plan says to do this.
- [x] Each AC verified per its tag (behavior→interface · invariant→property · non-functional→harness) — AC-1 to AC-4 through the endpoint, AC-5 by smoke run.
- [x] Boundary contract asserted richly (args/content), not bare "was called" — status, headers and whole rows.
- [x] ≥1 `e2e` AC present and GREEN (reachable through the running system) — AC-5, manual smoke run above.
- [x] Boundaries non-empty ⇒ a smoke AC exists (real boundary, staging) — AC-5, real database locally (no staging).

**Human verdict:** each item confirmed/dismissed (Path R: + SA) — the lane approve stamp records who signed
**Outcome:** clean → merge | divergence → Amendment (.lane/templates/AMENDMENT.md) → re-spec → re-run
