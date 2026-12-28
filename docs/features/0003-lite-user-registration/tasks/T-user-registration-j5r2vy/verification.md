---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "ca85c5c845874744decc910620047637c15959081377b427e0c679594fec3831"
---
## Verification — Task T-user-registration-j5r2vy — 2026-12-28
> Critic anchored to the frozen story snapshot (the external spec — `snapshot-TSD.md`), NOT to the code. ★GATE: owner confirms/dismisses every flag.

**Reviews:** two independent Critics, each given only the frozen spec and the diff. The second reviewed the code up to commit 01f3685. The B-7 fix that followed (four lines in `app/schemas.py`) has NOT been reviewed by a Critic; it is covered by its own test and the check noted under Divergent.

✅ **Conformant:** items matching spec
- 201, 409 and 422 replies; table, unique rule and creation at startup; trimming; salted slow hash of the whole password; no password or hash in replies or default logs; simultaneous requests; limits; extra fields ignored; tasks endpoints unchanged; no email service or lookups.
⚠️ **Divergent:** deviation + severity (shallow/deep)
- Fixed, Critic 1: emails with a Greek sigma could get two accounts through letter case (B-6).
- Fixed, Critic 2 (medium): the B-6 fix also changed the domain, which could turn an address into one at another domain (B-7). All 136,891 non-ASCII characters accepted in a domain were then checked: none changes it.
- Fixed, smoke check: PostgreSQL logged the hash when a duplicate was refused (B-5).
- For the owner to accept (shallow): a Greek `ς` before the `@` is stored and returned as `σ`, so `νίκος@…` is returned as `νίκοσ@…`.
- For the owner to accept (shallow): about 21 rare characters, such as `ſ` and `ı`, still escape the letter-case match.
- For the owner to accept (shallow): addresses on reserved domains (`a@foo.test`, `a@x.local`, `a@localhost`) and quoted or IP-address forms are refused as invalid.
🚨 **Suspected hallucination:** flag for human (false positives expected — do NOT reject PR on this alone)
- None. `hide_parameters` on the shared engine also hides values in tasks' database error logs; replies do not change.
❌ **Missing:** acceptance criteria not addressed
- None. Simultaneous registration is proven by smoke only, as the spec states.
- Not verified: the Docker image build. It fails here at the dependency download, also without this change (certificate error `UnknownIssuer` when reaching the package site).
- Not verified: PostgreSQL set to log every statement, which would probably log the hash.
- `docs/context/PRODUCT.md` and `BLUEPRINT.md` still say there are no accounts; they are human-maintained and not edited here.

**Smoke (AC-7), 2026-12-28:** this branch's backend (at B-5) on port 8099 against a temporary PostgreSQL 16 container whose `tasks` table was created by the earlier code. Registering returned 201 without the password; the stored value was an Argon2 hash; the same email in another case returned 409; ten pairs of simultaneous requests each gave one 201 and one 409; the existing task was still served; no password or hash in either log. Critic 2 repeated it on the B-6 code, with 20 requests at once. Local run, not staging; not repeated after B-7.

**TDD cycle log:**
| Behavior | RED ✅ | GREEN ✅ | Test = behavior not impl | Public interface only | Mocks @ boundary only |
|----------|--------|---------|--------------------------|----------------------|----------------------|
| B-1 register, hash | ✅ | ✅ | ✅ except one engine-setting assert | endpoint, plus stored rows and `verify_password` | ✅ |
| B-2 duplicates | ✅ | ✅ | ✅ | endpoint, plus stored rows | ✅ |
| B-3 invalid input | ✅ | ✅ | ✅ | endpoint, plus stored rows | ✅ |
| B-4 no repeated values | ✅ | ✅ | ✅ | ✅ | ✅ |
| B-5 no database error | ✅ | ✅ | ✅ | endpoint, plus database error events | ✅ |
| B-6 sigma letter case | ✅ | ✅ | ✅ | ✅ | ✅ |
| B-7 domain unchanged | ✅ | ✅ | ✅ | ✅ | ✅ |

Two back-fill commits hold tests written after the code: extra fields, password letter case, and length-refused passwords not repeated.

**Critic checklist:**
- [x] Mocks only at boundaries — no asserts on internal collaborators / call-counts — only PostgreSQL is replaced, by in-memory SQLite through the session dependency.
- [x] Each AC verified per its tag (behavior→interface · invariant→property · non-functional→harness) — AC-1 to AC-4 through the endpoint, AC-5 by B-1, B-4, B-5 and smoke, AC-6 in the B-4 test, AC-7 by smoke.
- [x] Boundary contract asserted richly (args/content), not bare "was called" — replies and stored rows are compared.
- [x] ≥1 `e2e` AC present and GREEN (reachable through the running system) — AC-7, manual smoke run above.
- [x] Boundaries non-empty ⇒ a smoke AC exists (real boundary, staging) — AC-7, real PostgreSQL locally (no staging).

**Human verdict:** each item confirmed/dismissed (Path R: + SA) — the lane approve stamp records who signed
**Outcome:** clean → merge, if the owner accepts the three shallow items above
