---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-29"
# planned_behaviors — machine-read count of RED→GREEN cycles (B-N). Leave empty to let
# lane infer from B-N labels below; SET it when an AC becomes a regression guard so
# `lane next` knows the remaining count (frontmatter edits need no re-approval).
planned_behaviors: "9"
approved_sha256: "bcc02a4d885cbb9636bd37f3f00a2ab89d68756010098b99856ef11b42285035"
---
## Exec Plan — Task T-login-q13kif
> Authored during planning, before any code. ★GATE where this kind signs the plan — run `lane` and read the step: at `approve-plan` a DEV/SA approves via `lane approve` BEFORE any code (lane writes the stamp). When `lane` says there is no plan gate on this kind, this document is drafted and never signed, and the approved spec is what bounds it. Resolve all ambiguities first either way.

**Will build:** (mapped to each AC)
- AC-1: on opening, the app asks the server who is logged in. "Not logged in" shows a new login screen, and the board (which loads the tasks) is not started.
- AC-2: a login request, and the person's name in the board header.
- AC-3: the login screen shows the message of a failed login and keeps the typed email.
- AC-4: the Log in button is disabled while a login is in progress.
- AC-5: a Log out button in the board header; an error toast if the logout request fails.
- AC-6: an error with Retry when the app cannot find out who is logged in.
- AC-7: the existing export tests get a logged-in reply from the fake network, and their shared opening step waits for the board. Their checks do not change.
**Approach:** three session calls in `lib/api.ts`, a hook for the login state beside `useTasks`, a login screen component, and `App` choosing between the login screen, the error and the board. The API client sends the login cookie with every request, which T-login-xdqimp also needs. Backend code is not touched.
**Boundaries & mocks:** (from the approved spec's Boundaries section) what's FAKED (network/external services, clock, randomness, filesystem) vs REAL. Each fake = an injected port. Boundaries non-empty ⇒ name the smoke AC that hits the real one in a realistic environment.
- Network: `fetch` is FAKED in tests, as in the export tests. REAL in AC-8.
- Browser cookie storage: jsdom cannot show it, so tests check that requests ask for cookies to be sent. REAL in AC-8, in a real browser.
- Database, clock and randomness: not used by the web app tests. REAL in AC-8.
**Behaviors (TDD order):** B-1 first (tracer bullet), then B-2, B-3, B-4, B-5, B-6, B-7, B-8
- B-1 (AC-1, AC-7): opening without a login shows the login screen and requests no tasks.
- B-2 (AC-2): opening with a valid login goes straight to the board, with the person's name in the header.
- B-3 (AC-2): logging in sends the typed email and password and shows the board with the name.
- B-4 (AC-3): a refused login shows the server's message and keeps the typed email.
- B-5 (AC-4): Log in cannot be pressed again while a login is in progress.
- B-6 (AC-2, AC-5): Log out in the header returns to the login screen.
- B-7 (AC-5): a failed logout shows an error toast and the board stays open.
- B-8 (AC-6): when the server cannot be reached on opening, an error with Retry appears, and Retry asks again.
- AC-8 [e2e]: not a RED/GREEN cycle. Smoke check in a real browser against the running app and a throwaway PostgreSQL, so that existing board data is not touched; result recorded in verification.
**PR will contain:**
- The above with tests in `frontend/src/`, and a short README note on creating an account, since there is no registration screen. No new dependencies; the browser used for AC-8 is not added to the project.
**Open questions / ambiguities:** (MUST be resolved before execution)
- None open. Choices made where the spec is silent, confirmed by signing this plan:
  - An email in an invalid format is sent to the server and gets the server's message, not the browser's own warning.
  - Any failure other than "Not logged in" on opening, such as a server error, also shows the error with Retry.
  - If the server cannot be reached while logging in, that error appears on the login screen in the same place as a refusal.
- Until T-login-xdqimp, the task endpoints still answer without a login; this task only hides the board in the web app.
**Path:** L (lean, default)
**Escalation signals hit (≥2 → R):** security (1)
**If overriding R→L:** n/a
- [ ] Refactor pass done (on green; tests unchanged) — before PR
