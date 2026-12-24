---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-24"
approved_sha256: "ee40074eca04efaef6dd085b94df041be2b576e3df5c507d0d8c3c74ef6ccb53"
---
## Verification — Task T-csv-export-k0iq8i — 2026-12-24
> Critic anchored to the frozen story snapshot (the external spec — `snapshot-TSD.md`), NOT to the code. ★GATE: owner confirms/dismisses every flag.

✅ **Conformant:** items matching spec
- Interfaces and Data / State: byte-order mark, comma, CRLF, RFC 4180 quoting (exact bytes asserted). Behavior: all six leading characters in title and description, export-only prefix, no truncation. Production code matches the spec.
⚠️ **Divergent:** deviation + severity (shallow/deep)
- None found by the Critic.
🚨 **Suspected hallucination:** flag for human (false positives expected — do NOT reject PR on this alone)
- Nothing looks invented. Risks outside the spec, none tried in a spreadsheet (owner to decide):
- `a;=1+1` is written unquoted, so a spreadsheet using `;` as list separator may split it and run `=1+1`.
- A leading line feed, leading space before `=`, or full-width `＝` gets no prefix.
- The `'` may show as visible text, and re-importing the file keeps it.
❌ **Missing:** acceptance criteria not addressed
- AC-5: not yet opened in Excel or Google Sheets.
- Access ("Same as S-0001.01"): no change or test in this diff; not verified here.

**Test run, 2026-12-24 (`lane review`):** 14 backend and 1 frontend test passed.

**Smoke (AC-5), 2026-12-24, recorded by the earlier review and not re-run:** this branch's backend on port 8012 against a temporary Postgres 16 container (removed afterwards). `GET /api/tasks/export` returned 200, the file starts with the byte-order mark, formula-leading values carry `'`, and a CSV parser reads the other values back, including 40,000 characters. Local run, not staging. Spreadsheet check: PENDING (owner). Excel may cut the 40,000-character cell at 32,767, which the spec allows.

**TDD cycle log:**
| Behavior | RED ✅ | GREEN ✅ | Test = behavior not impl | Public interface only | Mocks @ boundary only |
|----------|--------|---------|--------------------------|----------------------|----------------------|
| B-1 | ✅ | ✅ | ✅ | ✅ | see first checkbox |
| B-2 | ✅ | ✅ | ✅ | ✅ (the unchanged-task line reads the test's own objects) | see first checkbox |

**Critic checklist:** (whoever reviews settles EVERY line below before handing over — `done` refuses any open box)
> Holds → tick it `[x]` and add the evidence (file, test or AC).
> Does not apply to this task → remove the checkbox: rewrite the line as `- N/A: the item — why`.
> Fails → leave it `[ ]` and record the finding above; the owner decides.
- [x] Mocks only at boundaries — no asserts on internal collaborators / call-counts — `test_csv_export.py`: no call asserts; the `export` fixture stubs `crud.get_tasks` (database read), as the approved plan says.
- [x] Each AC verified per its tag (behavior→interface · invariant→property · non-functional→harness) — AC-1, AC-2, AC-4 through the endpoint; AC-3 by six parametrized cases through the endpoint (examples, not a property-based test). AC-5 is e2e and not yet verified (see Missing above).
- [x] Boundary contract asserted richly (args/content), not bare "was called" — exact bytes and whole values.
- [x] Boundaries non-empty ⇒ a smoke AC exists (real boundary, staging) — AC-5 exists (`behavior-spec.md`); not yet completed, and there is no staging.

**Human verdict:** each item confirmed/dismissed (Path R: + SA) — the lane approve stamp records who signed
**Outcome:** clean → merge | divergence → Amendment (.lane/templates/AMENDMENT.md) → re-spec → re-run
