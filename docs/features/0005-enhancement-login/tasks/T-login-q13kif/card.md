---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-29"
approved_sha256: "9da3c289f3b7e24a236c582d3ad29dcb2e19c15ed6df0196e6c20c9d3e39638e"
---
## Task T-login-q13kif — Web app: login screen, name in the header, log out
**Parent:** story S-0005.01 · feature 0005 (docs/features/0005-enhancement-login/ — its PRD.md + TSD.md)
**Slice:** the web app opens on a login screen or the board depending on whether the person is logged in, with their name and a Log out button in the board header, with its tests.
**Acceptance criteria:** (tag each `behavior`/`invariant`/`non-functional`/`e2e`; behavior ACs = observable outcome through an interface)
- [ ] AC-1 [behavior]: without a login, the app shows the login screen (Email, Password, Log in), shows no tasks and requests none
- [ ] AC-2 [behavior]: logging in shows the board with the person's name and a Log out button in the header; opening the app with a valid login goes straight to the board
- [ ] AC-3 [behavior]: a refused login shows the server's message on the login screen and keeps the typed email
- [ ] AC-4 [behavior]: the Log in button cannot be pressed again while a login is in progress
- [ ] AC-5 [behavior]: logging out returns to the login screen; if the logout request fails, an error toast appears and the board stays open
- [ ] AC-6 [behavior]: if the server cannot be reached when the app opens, an error with Retry appears, and Retry asks again
- [ ] AC-7 [invariant]: existing board and export behavior is unchanged for a logged-in person; existing tests that open the app are updated only so that they start logged in
- [ ] AC-8 [e2e]: in the running app, a registered person logs in, sees their name, is still logged in after a reload, and logs out
**End-to-end AC:** AC-8 [e2e] — the login cycle in a browser against the running app.
**Tests:** AC-1, AC-2, AC-3, AC-4, AC-5, AC-6
<!-- exception: Tests: N/A — reason: config | scaffolding | spike | tooling | integration.  Tests: refactor — <what stays green> for behaviour-preserving work (lane proves pass→pass) -->
**Test scope:** frontend/src/   ← documentation: where this task's OWN tests live. This line is a human pointer only.
<!-- approval: written by `lane approve` as frontmatter (approved_by/at/sha256) after a human confirms — never hand-edit -->
**Done =** reviewable PR, all tests pass, links to chain. One PR per task (default).
