---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-29"
approved_sha256: "738cde8974017893f283f457a9332abe33ab9b3eb95f774fde80c9c2ab1c3752"
---
## Task T-login-xdqimp — Protect the board: tasks need a login
**Parent:** story S-0005.02 · feature 0005 (docs/features/0005-enhancement-login/ — its PRD.md + TSD.md)
**Slice:** every `/api/tasks` endpoint requires a valid login, and the web app returns to the login screen when a login ends, with tests in both tiers.
**Acceptance criteria:** (tag each `behavior`/`invariant`/`non-functional`/`e2e`; behavior ACs = observable outcome through an interface)
- [ ] AC-1 [behavior]: without a valid cookie (missing, unknown, expired or logged out) every `/api/tasks` endpoint, including the export, returns 401 "Not logged in" with no task data and changes nothing
- [ ] AC-2 [behavior]: that 401 comes before any other check, so it is the same for a missing task and for invalid input
- [ ] AC-3 [behavior]: with a valid login every `/api/tasks` endpoint works as before, and two logged-in people see and change the same board
- [ ] AC-4 [behavior]: when a load, create, edit, move, delete or export is refused with 401, the web app stops showing tasks and returns to the login screen with "Please log in again"; other failures are reported as they are today
- [ ] AC-5 [invariant]: registering, logging in and the health check work without a login
- [ ] AC-6 [invariant]: existing tasks are kept unchanged; existing tests that use the board are updated only to log in first
- [ ] AC-7 [e2e]: in the running app with existing tasks in a real database, tasks are refused without a login; after logging in, a person creates, edits, moves, exports and deletes a task; when the login ends, the next action returns them to the login screen
**End-to-end AC:** AC-7 [e2e] — the protected board in a browser against the running app.
**Tests:** AC-1, AC-2, AC-3, AC-4
<!-- exception: Tests: N/A — reason: config | scaffolding | spike | tooling | integration.  Tests: refactor — <what stays green> for behaviour-preserving work (lane proves pass→pass) -->
**Test scope:** backend/tests/, frontend/src/   ← documentation: where this task's OWN tests live. This line is a human pointer only.
<!-- approval: written by `lane approve` as frontmatter (approved_by/at/sha256) after a human confirms — never hand-edit -->
**Done =** reviewable PR, all tests pass, links to chain. One PR per task (default).
