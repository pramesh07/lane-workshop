---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-29"
approved_sha256: "5b38d0e6828d65787f9e338ae6a4524836f69b06e4197f783783753a7271da02"
---
## Verification — Task T-login-lssyjl — 2026-12-29
> Critic anchored to the frozen story snapshot (the external spec — `snapshot-TSD.md`), NOT to the code. ★GATE: owner confirms/dismisses every flag.

**Reviews:** one independent Critic, told to work from the frozen spec and the diff. The patch also contained the exec plan and behavior spec, so the Critic saw their text; it reports basing no judgement on them. It reviewed the code up to B-8. The B-9 fix (one field in `app/schemas.py`) and the two back-filled tests came after and have NOT been reviewed by a Critic.

✅ **Conformant:** items matching spec
- The three `/api/session` endpoints and their replies; cookie attributes and the `SESSION_COOKIE_SECURE` setting; random cookie value stored only one-way; no change to existing tables; email matching as at registration; exact password comparison; one refusal for all wrong details; the exact 24-hour limit; cleanup of expired logins; logout ending every copy of one login and no other; no password or stored form in replies.
⚠️ **Divergent:** deviation + severity (shallow/deep)
- Fixed, Critic (medium): a password containing half of a Unicode surrogate pair caused a 500 instead of a 422 (B-9).
- Fixed, Critic (low, test gap): nothing showed that a login identifies the right person when there are several accounts. Test added; it fails when the code is broken that way.
- Fixed, Critic (low, test gap): nothing showed that a login deletes other people's expired logins. Test added; it fails when the code is broken that way.
🚨 **Suspected hallucination:** flag for human (false positives expected — do NOT reject PR on this alone)
- None.
❌ **Missing:** acceptance criteria not addressed
- None for this card. The web app part of TSD S-0005.01 belongs to T-login-q13kif, and the task endpoints stay open until T-login-xdqimp.
- Not verified: the Docker image build, and a real browser holding the cookie (T-login-q13kif covers the browser).
- `docs/context/PRODUCT.md` and `BLUEPRINT.md` still say there are no accounts or authentication; they are not edited here.

**Smoke (AC-9), 2026-12-29:** the final code on port 8011 against a temporary PostgreSQL 16 container. Register, log in, ask who is logged in and log out all worked; a copied cookie worked until logout and then stopped, while another login kept working; five kinds of wrong details, including null characters, got the same 401; invalid text got 422; two people were each recognised as themselves; the stored value was a 64-character hash; no database or server errors were logged. Median reply time over 30 tries each: wrong password 32.7 ms, unknown email 28.3 ms. Local run, not staging.

**TDD cycle log:** `lane verify` replayed all nine from RED to GREEN with the tests unchanged.
| Behavior | RED ✅ | GREEN ✅ | Test = behavior not impl | Public interface only | Mocks @ boundary only |
|----------|--------|---------|--------------------------|----------------------|----------------------|
| B-1 log in and be recognised | ✅ | ✅ | ✅ | endpoints, plus stored rows | ✅ |
| B-2 one refusal | ✅ | ✅ | ✅ except the equal-work test, which records password checks | endpoints, plus stored rows and the recorded checks | ✅ (the check is recorded, not replaced) |
| B-3 email matching | ✅ | ✅ | ✅ | ✅ | ✅ |
| B-4 24-hour limit | ✅ | ✅ | ✅ | ✅ | ✅ |
| B-5 expired logins deleted | ✅ | ✅ | ✅ | endpoints, plus stored rows | ✅ |
| B-6 log out | ✅ | ✅ | ✅ | endpoints, plus stored rows | ✅ |
| B-7 malformed input | ✅ | ✅ | ✅ | ✅ | ✅ |
| B-8 Secure setting | ✅ | ✅ | ✅ | endpoints, plus the setting | ✅ |
| B-9 invalid text password | ✅ | ✅ | ✅ | ✅ | ✅ |

One back-fill commit holds the two tests written after the code (see Divergent).

**Critic checklist:**
- [x] Mocks only at boundaries — no asserts on internal collaborators / call-counts — holds, with one exception that the owner confirms by signing this report. Only PostgreSQL and the clock are replaced. The exception is the B-2 test `test_an_unknown_email_costs_the_same_password_check`, which records the real password checks and compares their number and cost. The spec requires equal password-checking work for an unknown email, no reply shows that work, and measuring time instead would make the test unreliable. The smoke run's reply times agree with it.
- [x] Each AC verified per its tag (behavior→interface · invariant→property · non-functional→harness) — AC-1 to AC-6 through the endpoints, AC-7 in the B-1, B-2, B-7 and B-9 tests, AC-8 in B-1 and B-8, AC-9 by smoke.
- [x] Boundary contract asserted richly (args/content), not bare "was called" — replies, cookie attributes and stored rows are compared.
- [x] ≥1 `e2e` AC present and GREEN (reachable through the running system) — AC-9, smoke run above.
- [x] Boundaries non-empty ⇒ a smoke AC exists (real boundary, staging) — AC-9, real PostgreSQL locally (no staging).

**Human verdict:** each item confirmed/dismissed (Path R: + SA) — the lane approve stamp records who signed
**Outcome:** clean → merge, with the one checklist exception above
