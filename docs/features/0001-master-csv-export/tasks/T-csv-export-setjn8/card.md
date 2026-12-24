---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
approved_sha256: "a6b66b8e525460f2ef87bdf9e079b3869d3ca17fe38d5f366e96f4d5a710aa3b"
---
## Task T-csv-export-setjn8 — Backend: export the board as CSV
**Parent:** story S-0001.01 · feature 0001 (docs/features/0001-master-csv-export/ — its BRIEFING.md + PRD.md + TSD.md)
**Slice:** the export endpoint returns every task as a CSV file, with its tests.
**Acceptance criteria:** (tag each `behavior`/`invariant`/`non-functional`/`e2e`; behavior ACs = observable outcome through an interface — NO "calls X / saves to table Y / uses lib Z")
- [ ] AC-1 [behavior]: `GET /api/tasks/export` returns 200, `text/csv; charset=utf-8`, as an attachment named `todo-board.csv`; the path is not read as a task id
- [ ] AC-2 [behavior]: the file has the header `Title, Description, Status, Created (UTC), Updated (UTC)` and one row per task; status reads as the column name, dates as `YYYY-MM-DD HH:MM:SS` in UTC, a missing description as an empty cell
- [ ] AC-3 [behavior]: rows are ordered To Do, In Progress, In Review, Done, then by position, ties oldest first
- [ ] AC-4 [behavior]: with no tasks the file holds the header row only
- [ ] AC-5 [e2e]: requesting the endpoint on the running app downloads the board
**End-to-end AC:** AC-5 [e2e] — requesting the endpoint on the running app downloads the board.
**Tests:** AC-1, AC-2, AC-3, AC-4
<!-- exception: Tests: N/A — reason: config | scaffolding | spike | tooling | integration.  Tests: refactor — <what stays green> for behaviour-preserving work (lane proves pass→pass) -->
**Test scope:** backend/tests/   ← documentation: where this task's OWN tests live. Scope is NOT configured — red/green scope to the changed test files and `verify` derives it from the RED commits (ADR-0002); `review` runs the FULL suite. This line is a human pointer only.
<!-- approval: written by `lane approve` as frontmatter (approved_by/at/sha256) after a human confirms — never hand-edit -->
**Done =** reviewable PR, all tests pass, links to chain. One PR per task (default).
