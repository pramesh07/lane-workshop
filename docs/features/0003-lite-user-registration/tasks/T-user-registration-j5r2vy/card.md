## Task T-user-registration-j5r2vy — Register an account
**Parent:** story S-0003.01 · feature 0003 (docs/features/0003-lite-user-registration/ — its INTENT.md + DESIGN.md)
**Slice:** `POST /api/users` creates an account, protects the password and refuses duplicates and invalid input, with its tests.
**Acceptance criteria:** (tag each `behavior`/`invariant`/`non-functional`/`e2e`; behavior ACs = observable outcome through an interface — NO "calls X / saves to table Y / uses lib Z")
- [ ] AC-1 [behavior]: registering returns 201 with exactly `id`, `name`, `email`, `created_at`; name and email are trimmed and email is lower-cased; the stored password is a salted slow hash of the whole password exactly as sent
- [ ] AC-2 [behavior]: an email that already has an account, in any letter case or with surrounding spaces, gets 409 `Email already registered`, also when the conflict only appears at save time; the first account is unchanged
- [ ] AC-3 [behavior]: a missing or invalid name, email or password gets 422 naming the field, and nothing is stored
- [ ] AC-4 [behavior]: no 422 reply repeats submitted values, including the password
- [ ] AC-5 [invariant]: the password and its hash appear in no reply and in no log
- [ ] AC-6 [invariant]: existing endpoints, including their 422 replies, are unchanged
- [ ] AC-7 [e2e]: on the running app with PostgreSQL, registering works, the stored password is unreadable, the same email in another case is refused, and two simultaneous registrations give one 201 and one 409
**End-to-end AC:** AC-7 [e2e] — reachable through the running app (required: green component/unit ≠ reachable)
**Tests:** AC-1, AC-2, AC-3, AC-4  ← ordered; first = tracer bullet
<!-- exception: Tests: N/A — reason: config | scaffolding | spike | tooling | integration.  Tests: refactor — <what stays green> for behaviour-preserving work (lane proves pass→pass) -->
**Test scope:** backend/tests/   ← documentation: where this task's OWN tests live. Scope is NOT configured — red/green scope to the changed test files and `verify` derives it from the RED commits (ADR-0002); `review` runs the FULL suite. This line is a human pointer only.
<!-- approval: written by `lane approve` as frontmatter (approved_by/at/sha256) after a human confirms — never hand-edit -->
**Done =** reviewable PR, all tests pass, links to chain. One PR per task (default).
