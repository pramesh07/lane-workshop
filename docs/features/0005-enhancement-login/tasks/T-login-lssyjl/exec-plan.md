---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-29"
# planned_behaviors — machine-read count of RED→GREEN cycles (B-N). Leave empty to let
# lane infer from B-N labels below; SET it when an AC becomes a regression guard so
# `lane next` knows the remaining count (frontmatter edits need no re-approval).
planned_behaviors: "8"
approved_sha256: "1a66e458ac25a563bcc3fd33f54a76f17b7d963937d90236ff5ae9a02b7977ab"
---
## Exec Plan — Task T-login-lssyjl
> Authored during planning, before any code. ★GATE where this kind signs the plan — run `lane` and read the step: at `approve-plan` a DEV/SA approves via `lane approve` BEFORE any code (lane writes the stamp). When `lane` says there is no plan gate on this kind, this document is drafted and never signed, and the approved spec is what bounds it. Resolve all ambiguities first either way.

**Will build:** (mapped to each AC)
- AC-1: a table of logins, a login input shape, login operations in `crud.py`, and `POST` and `GET /api/session` in a new `routers/session.py`, registered in `main.py`. The reply reuses the existing user shape.
- AC-2: one refusal for every kind of wrong detail, with the password check also run when the email is unknown.
- AC-3: the email goes through the same normalization as registration.
- AC-4: the 24-hour limit, and deletion of expired logins at each new login.
- AC-5: `DELETE /api/session`.
- AC-6: the session router uses the rule the users router already has for leaving submitted values out of 422 replies.
- AC-7: only a one-way form of the cookie value is stored. Asserted in the B-1, B-2 and B-7 tests.
- AC-8: cookie attributes (asserted in B-1) and a `SESSION_COOKIE_SECURE` setting, default false (B-8).
**Approach:** routers, crud, models layering as for tasks and users. The lookup of the current login is written so that T-login-xdqimp can reuse it to protect the task endpoints. Task endpoints and the frontend are not touched here.
**Boundaries & mocks:** (from the approved spec's Boundaries section) what's FAKED (network/external services, clock, randomness, filesystem) vs REAL. Each fake = an injected port. Boundaries non-empty ⇒ name the smoke AC that hits the real one in a realistic environment.
- PostgreSQL: replaced in tests by an in-memory SQLite database through the session dependency. REAL in AC-9.
- Clock: injected as a dependency, FAKED in tests so that the 24-hour limit is checked exactly. REAL in AC-9.
- Randomness: REAL everywhere; tests check that two logins get different values.
- Browser cookie storage: the test client's cookie handling in tests; an HTTP client in AC-9. A real browser is covered by T-login-q13kif.
**Behaviors (TDD order):** B-1 first (tracer bullet), then B-2, B-3, B-4, B-5, B-6, B-7, B-8
- B-1 (AC-1, AC-7, AC-8): log in, get the cookie, and be recognised by it; no valid cookie is 401.
- B-2 (AC-2, AC-7): every kind of wrong detail gets the same refusal, and an unknown email costs a password check.
- B-3 (AC-3): email case and surrounding spaces are ignored; password spaces are not.
- B-4 (AC-4): a login ends 24 hours after it was made, however much it was used.
- B-5 (AC-4): expired logins are deleted at the next login; valid ones are kept.
- B-6 (AC-5): logging out ends that login for every copy and no other, and is 204 without a login.
- B-7 (AC-6, AC-7): 422 names the field and does not repeat submitted values.
- B-8 (AC-8): the cookie is Secure only when the setting is on.
- AC-9 [e2e]: not a RED/GREEN cycle. Smoke check of register, log in, ask, log out on the running API against a real PostgreSQL, in a separate throwaway database so that the existing board data is not touched; result recorded in verification.
**PR will contain:**
- The above with tests, the new endpoints in the README's API table, and the new setting in `.env.example` and `docker-compose.yml`. No new dependencies.
**Open questions / ambiguities:** (MUST be resolved before execution)
- None. The logins table is new, so startup creates it in existing databases without a migration. `docs/context/` statements that there are no accounts or login are reported at handoff, not edited here.
**Path:** L (lean, default)
**Escalation signals hit (≥2 → R):** security (1)
**If overriding R→L:** n/a
- [ ] Refactor pass done (on green; tests unchanged) — before PR
