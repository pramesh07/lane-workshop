---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
approved_sha256: "c1e913d67d37d518a842b48e66beb4cb6482303415a5bb95c5ce3b4f9aa2671f"
---
## Task T-csv-export-0rdm6z — Frontend: Export button
**Parent:** story S-0001.01 · feature 0001 (docs/features/0001-master-csv-export/ — its BRIEFING.md + PRD.md + TSD.md)
**Slice:** a header button that downloads the file from the export endpoint, with its tests.
**Acceptance criteria:** (tag each `behavior`/`invariant`/`non-functional`/`e2e`; behavior ACs = observable outcome through an interface — NO "calls X / saves to table Y / uses lib Z")
- [ ] AC-1 [behavior]: pressing Export in the board header saves a file named `todo-board.csv` with the content the server returned, also when the board is empty
- [ ] AC-2 [behavior]: while an export is in progress the button cannot be pressed again
- [ ] AC-3 [behavior]: if the request fails, an error toast appears, no file is saved and the board is unchanged
- [ ] AC-4 [e2e]: a user clicks Export in the running app and gets the CSV file
**End-to-end AC:** AC-4 [e2e] — a user downloads the board from the running app.
**Tests:** AC-1, AC-2, AC-3
<!-- exception: Tests: N/A — reason: config | scaffolding | spike | tooling | integration.  Tests: refactor — <what stays green> for behaviour-preserving work (lane proves pass→pass) -->
**Test scope:** frontend/src/   ← documentation: where this task's OWN tests live. Scope is NOT configured — red/green scope to the changed test files and `verify` derives it from the RED commits (ADR-0002); `review` runs the FULL suite. This line is a human pointer only.
<!-- approval: written by `lane approve` as frontmatter (approved_by/at/sha256) after a human confirms — never hand-edit -->
**Done =** reviewable PR, all tests pass, links to chain. One PR per task (default).
