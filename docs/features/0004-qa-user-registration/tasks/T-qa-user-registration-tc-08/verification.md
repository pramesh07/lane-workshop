---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "0ab31926b70171351d242af7c3aa3ebd159e79d347df747c4711d60545ec1b74"
---
## Verification — Task T-qa-user-registration-tc-08 — 2026-12-28
> The QA report of one case — gate 3, the case's last stamp (after the storyboard's). Copy to `verification.md` BEFORE
> `lane review`. The stamp binds the storyboard through its sha256 below. How to fill and
> resolve it: `.lane/assists/qa-storyboard.md`, "After a PASS".

**Result:** clean — the case passed when explored, and its automated test passes alone and with the whole suite
**Case:** [S-0004.08 — TC-08: Refusals never repeat the password](snapshot-TSD.md)
**Storyboard:** [STORYBOARD.md](STORYBOARD.md) — Outcome PASS — sha256 ccbb2036c464cd7bd3f2a038041410efa8ae390b1cdba0bb09353d8a64847dcb
**Test:** `qa-automation/tests/user-registration/tc-08-refusals-never-repeat-the-password.spec.ts`

🧪 **Test runs** — the runner's report, pasted as printed (list reporter), never retyped
```
$ npx playwright test tests/user-registration/tc-08-refusals-never-repeat-the-password.spec.ts --reporter=list
  ✓  1 [chromium] › tests/user-registration/tc-08-refusals-never-repeat-the-password.spec.ts:3:1 › TC-08: Refusals never repeat the password (65ms)
  1 passed (7.2s)

$ npm test -- --reporter=list
  ✓  1 [chromium] › tests/user-registration/tc-08-refusals-never-repeat-the-password.spec.ts:3:1 › TC-08: Refusals never repeat the password (83ms)
  ✓  2 [chromium] › tests/board.spec.ts:4:3 › board › loads with all four columns @smoke (357ms)
  ✓  3 [chromium] › tests/board.spec.ts:14:3 › board › creates and deletes a task @smoke (1.1s)
  3 passed (2.4s)
```

⚠️ **Divergent:** The test adds a unique suffix to the case's email (shallow), as this repo's test-case guide asks, so repeats and retries on one database do not clash. Letter case, spaces and domain are kept.

❌ **Missing:** none

**Notes from the independent review:**
- The database is mocked with SQLite, so PostgreSQL behaviour is not covered here.
- `BASE_URL` pointed at a temporary copy of the app, built from the same code, with a mock database.
- Startup log lines are left out of the test runs above. The Critic re-ran the single test itself and relied on this report for the whole suite.
- Shared setup, minor: the mock API starts for every Playwright run, board tests included, so `uv` and a free port 8100 are always needed; its small database files stay in the system temp folder.

**Reviewer checklist:** (`lane approve` refuses while one is open)
- [x] Storyboard: Outcome PASS; step headings = the case's steps, verbatim, no extra steps; no duplicate steps; each step has a verdict; a UI case: a screenshot for every step — an API case: each step's request and response — Critic: headings and verdicts compared, requests and replies recorded
- [x] Storyboard sha256 above = the committed file; the evidence list = the files in `exploration/` (an API case: none) — Critic: hash recomputed and equal; API case, no files
- [x] Every expected result is asserted, through the UI or public API only — Critic: every expected result asserted
- [x] Asserted values come from the CASE, never from a storyboard "Saw" line — Critic: values match the case, apart from the suffix above
- [x] The test creates its own data — Critic: the test sends its own data
- [x] No product code changed — Critic: only `docs/` and `qa-automation/` changed
- [x] No fixed sleeps — Critic: none found
- [x] Passes alone AND with the whole e2e suite — alone: re-run by the Critic; whole suite: the run above

**Removed checks:** "user-facing selectors" — an API case has no page

**Next:** clean → `lane done` · test wrong → fix the test, `lane review` again · case wrong → amend TEST-CASES.md (gate 2 reopens)
