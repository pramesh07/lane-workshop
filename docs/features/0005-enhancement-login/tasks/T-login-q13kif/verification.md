---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-29"
approved_sha256: "613bd64574f1d246df04b6cab3a03230ba77d8259b0f7cef40de49f6ba4f5179"
---
## Verification — Task T-login-q13kif — 2026-12-29
> Critic anchored to the frozen story snapshot (the external spec — `snapshot-TSD.md`), NOT to the code. ★GATE: owner confirms/dismisses every flag.

**Reviews:** one independent Critic, given only the frozen spec and the diff; it also searched the backend for its CORS and password rules. The diff contained the exec plan and behavior spec, so the Critic saw their text. It reviewed the code up to B-8 and ran no tests. The B-9 fix came after and has NOT been reviewed by a Critic.

✅ **Conformant:** items matching spec
- On opening, the app asks who is logged in and shows the board, the login screen, or an error with Retry; no tasks are requested before login. Login screen, refused login, name and Log out in the header, logout and failed logout. Only the API client calls the session endpoints, with cookies included.
⚠️ **Divergent:** deviation + severity (shallow/deep)
- Fixed, Critic (medium): when the tasks could not be loaded, a logged-in person saw only Retry, with no name and no way to log out. The header now stays, with the name and Log out only (B-9). This changes how that existing error screen looks.
- Fixed, found in the browser check: at 375 px wide the name disappeared and Log out ran off the screen. The header now wraps, and a long name is shortened.
- Not fixed, Critic (low): Log out can be pressed twice on a slow connection. If the person logs in again before the second reply arrives, that reply could remove the new cookie. Not reproduced; the spec asks for this guard only on Log in.
- Not fixed, Critic (low): a 422 reply would show as unreadable text. This was so before, and the login form always sends two text values, which should not cause one.
🚨 **Suspected hallucination:** flag for human (false positives expected — do NOT reject PR on this alone)
- None. The error with Retry also appears for server errors on opening, as the signed plan states.
❌ **Missing:** acceptance criteria not addressed
- None for this card. The task endpoints still answer without a login until T-login-xdqimp.
- Test gaps, Critic (low), left open: tests check that cookies are sent only on the opening request (all requests share that code, and the browser check covers login and logout); the toast test does not prove that the message is a toast; sending the form with Enter is covered only by the browser check.
- `docs/context/PRODUCT.md` and `BLUEPRINT.md` are not edited here.

**Smoke (AC-8), 2026-12-29:** the final code in headless Chrome, against the running API and a temporary PostgreSQL 16 container. An account registered through the API: wrong password and an invalid email format were refused with the server's message; login showed the board and the name; the browser held the cookie as HttpOnly and SameSite=Lax; still logged in after a reload; logout returned to the login screen and removed the cookie, also after a reload. Failed logout, Retry on opening and Retry for tasks worked with requests blocked. The header fit at 375 and 1280 px with an 8- and a 100-character name. No uncaught page errors. Local run, not staging; Chrome only, and the Docker image build was not tried.

**TDD cycle log:** `lane verify` replayed all nine from RED to GREEN with the tests unchanged.
| Behavior | RED ✅ | GREEN ✅ | Test = behavior not impl | Public interface only | Mocks @ boundary only |
|----------|--------|---------|--------------------------|----------------------|----------------------|
| B-1 no login: login screen, no task request | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |
| B-2 valid login opens the board with the name | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |
| B-3 logging in | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |
| B-4 refused login | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |
| B-5 Log in disabled while in progress | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |
| B-6 log out | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |
| B-7 failed logout | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |
| B-8 unreachable server and Retry | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |
| B-9 name and Log out when tasks cannot load | ✅ | ✅ | ✅ | ✅ screen and requests | ✅ |

**Critic checklist:**
- [x] Mocks only at boundaries — no asserts on internal collaborators / call-counts — only `fetch` and the browser's `matchMedia` are replaced. Request counts are checked at the network boundary, where "requests none" and "cannot be pressed again" are visible.
- [x] Each AC verified per its tag (behavior→interface · invariant→property · non-functional→harness) — AC-1 to AC-6 through the rendered app in `login.test.tsx`; AC-7 by the existing export tests, changed only to start logged in and wait for the board; AC-8 by smoke.
- [x] Boundary contract asserted richly (args/content), not bare "was called" — method, path, login body and cookie mode.
- [x] ≥1 `e2e` AC present and GREEN (reachable through the running system) — AC-8, smoke run above.
- [x] Boundaries non-empty ⇒ a smoke AC exists (real boundary, staging) — AC-8, real browser and PostgreSQL locally (no staging).

**Human verdict:** each item confirmed/dismissed (Path R: + SA) — the lane approve stamp records who signed
**Outcome:** clean → merge, with the open low-severity items above
