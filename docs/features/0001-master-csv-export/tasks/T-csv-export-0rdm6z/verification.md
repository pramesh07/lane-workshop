## Verification — Task T-csv-export-0rdm6z — 2026-12-24
> Critic anchored to the frozen story snapshot (the external spec — `snapshot-TSD.md`), NOT to the code. ★GATE: owner confirms/dismisses every flag.

✅ **Conformant:** items matching spec
- Export button in the board header saves `todo-board.csv`, including on an empty board.
- Disabled while an export is in progress.
- A failed request shows an error toast, saves no file and leaves the board unchanged.
- Only the API client (`api.exportTasks`) calls the endpoint.

⚠️ **Divergent:** deviation + severity (shallow/deep)
- No functional divergence found. Low-severity notes from the Critic, not changed:
  - `frontend/src/lib/save-file.ts`: the link is not attached to the document and the URL is revoked right after `click()`; some older Safari/Firefox versions can then save nothing. Not reproduced.
  - `frontend/src/export.test.tsx`: the fake `fetch` ignores the HTTP method, and the in-progress test asserts `disabled` without counting requests.

🚨 **Suspected hallucination:** flag for human (false positives expected — do NOT reject PR on this alone)
- None.

❌ **Missing:** acceptance criteria not addressed
- The spec's smoke test is not automated. Manual run on 2026-12-24: worktree frontend and backend against the real database, Export pressed in the built-in browser with the save step intercepted. It produced `todo-board.csv` with the header and the 2 stored tasks. A real file download was NOT observed; the owner must confirm it.

**TDD cycle log:**
| Behavior | RED ✅ | GREEN ✅ | Test = behavior not impl | Public interface only | Mocks @ boundary only |
|----------|--------|---------|--------------------------|----------------------|----------------------|
| B-1: saves `todo-board.csv` with the server's content | ✅ | ✅ | ✅ | ✅ | ✅ |
| B-2: no second export while one is in progress | ✅ | ✅ | ✅ | ✅ | ✅ |
| B-3: failure shows a toast and saves nothing | ✅ | ✅ | ✅ | ✅ | ✅ |

**Critic checklist:** (checkboxes — `done` only enforces checkboxes; resolve each)
- [x] Mocks only at boundaries — no asserts on internal collaborators / call-counts
- [x] Each AC verified per its tag (behavior→interface · invariant→property · non-functional→harness)
- [x] Boundary contract asserted richly (args/content), not bare "was called"
- [ ] ≥1 `e2e` AC present and GREEN (reachable through the running system)
- [ ] Boundaries non-empty ⇒ a smoke AC exists (real boundary, staging)

**Human verdict:** each item confirmed/dismissed (Path R: + SA) — the lane approve stamp records who signed
**Outcome:** clean → merge | divergence → Amendment (.lane/templates/AMENDMENT.md) → re-spec → re-run
