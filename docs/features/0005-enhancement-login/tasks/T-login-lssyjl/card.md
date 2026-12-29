---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-29"
approved_sha256: "7c893e5bfb1897805f1d41a76e22c35d53469834c65931913fe4c05b0e13941c"
---
## Task T-login-lssyjl — API: log in, ask who is logged in, log out
**Parent:** story S-0005.01 · feature 0005 (docs/features/0005-enhancement-login/ — its PRD.md + TSD.md)
**Slice:** the three `/api/session` endpoints and the stored logins behind them, with their tests. The board stays open until T-login-xdqimp.
**Acceptance criteria:** (tag each `behavior`/`invariant`/`non-functional`/`e2e`; behavior ACs = observable outcome through an interface)
- [ ] AC-1 [behavior]: logging in with a registered email and its password returns 200 with the person's id, name, email and creation time and sets the `todo_session` cookie; sending that cookie to `GET /api/session` returns the same person, and without a valid cookie it returns 401 "Not logged in"
- [ ] AC-2 [behavior]: a wrong password, an unknown email, an email in an invalid format and a password of a length registration would not allow all get the same 401 "Incorrect email or password" and no cookie; an unknown email in a valid format costs the same password-checking work as a wrong password
- [ ] AC-3 [behavior]: case and surrounding spaces in the email are ignored; the password is compared exactly as typed
- [ ] AC-4 [behavior]: a login works until just before 24 hours after it was made and is refused from 24 hours on, even if used in between; expired logins are deleted when anyone next logs in
- [ ] AC-5 [behavior]: logging out returns 204, clears the cookie and ends that login for every copy of the cookie, while the person's other logins keep working; logging out without a valid login also returns 204
- [ ] AC-6 [behavior]: a missing field or a value that is not text gets 422 naming the field, without repeating submitted values
- [ ] AC-7 [invariant]: no reply contains the password or its stored form, and the database never holds the raw cookie value
- [ ] AC-8 [invariant]: the cookie is HttpOnly, SameSite=Lax, Path `/`, lasts 24 hours, and is marked Secure only when `SESSION_COOKIE_SECURE` is true
- [ ] AC-9 [e2e]: against the running backend and a real database, a person registers, logs in, asks who is logged in and logs out
**End-to-end AC:** AC-9 [e2e] — the full login cycle through the running API.
**Tests:** AC-1, AC-2, AC-3, AC-4, AC-5, AC-6, AC-7, AC-8
<!-- exception: Tests: N/A — reason: config | scaffolding | spike | tooling | integration.  Tests: refactor — <what stays green> for behaviour-preserving work (lane proves pass→pass) -->
**Test scope:** backend/tests/   ← documentation: where this task's OWN tests live. This line is a human pointer only.
<!-- approval: written by `lane approve` as frontmatter (approved_by/at/sha256) after a human confirms — never hand-edit -->
**Done =** reviewable PR, all tests pass, links to chain. One PR per task (default).
