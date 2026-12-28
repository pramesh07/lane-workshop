---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "8c5eb35f124752e9b6be878fc1800844ef0c7b76fc1768119e30cc80e02285d7"
---
## Verification — Task T-qa-user-registration-tc-03 — 2026-12-28
> The QA report of one case — gate 3, the case's last stamp (after the storyboard's). Copy to `verification.md` BEFORE
> `lane review`. The stamp binds the storyboard through its sha256 below. How to fill and
> resolve it: `.lane/assists/qa-storyboard.md`, "After a PASS".

**Result:** clean — the case passed when explored, and its automated test passes alone and with the whole suite
**Case:** [S-0004.03 — TC-03: Letter case and spaces do not allow duplicates](snapshot-TSD.md)
**Storyboard:** [STORYBOARD.md](STORYBOARD.md) — Outcome PASS — sha256 6fb2ad676e862ded5f5eb3bdf7f9f9df37180b36c4dc10532c289995afeeb64d
**Test:** `qa-automation/tests/user-registration/tc-03-letter-case-and-spaces.spec.ts`

🧪 **Test runs** — the runner's report, pasted as printed (list reporter), never retyped
```
$ npx playwright test tests/user-registration/tc-03-letter-case-and-spaces.spec.ts --reporter=list
  ✓  1 [chromium] › tests/user-registration/tc-03-letter-case-and-spaces.spec.ts:3:1 › TC-03: Letter case and spaces do not allow duplicates (169ms)
  1 passed (2.5s)

$ npm test -- --reporter=list
  3 passed (2.3s)
```

⚠️ **Divergent:** The test adds a unique suffix to the case's email (shallow), as this repo's test-case guide asks, so repeats and retries on one database do not clash. Letter case, spaces and domain are kept.

❌ **Missing:** none

**Notes from the independent review:**
- The database is mocked with SQLite, so PostgreSQL behaviour is not covered here.
- Startup log lines are left out of the test runs above. The Critic re-ran the single test itself and relied on this report for the whole suite.
- Shared setup, minor: the mock API starts for every Playwright run, board tests included, so `uv` and a free port 8100 are always needed; its small database files stay in the system temp folder.

**Reviewer checklist:** (`lane approve` refuses while one is open)
- [x] Storyboard: Outcome PASS; step headings = the case's steps, verbatim, no extra steps; no duplicate steps; each step has a verdict; a UI case: a screenshot for every step — an API case: each step's request and response — Critic: headings and verdicts compared, requests and replies recorded
- [x] Storyboard sha256 above = the committed file; the evidence list = the files in `exploration/` (an API case: none) — Critic: hash recomputed and equal; API case, no files
- [x] Every expected result is asserted, through the UI or public API only — Critic: every expected result asserted
- [x] Asserted values come from the CASE, never from a storyboard "Saw" line — Critic: values match the case, apart from the email suffix above
- [x] The test creates its own data — Critic: the test sends its own data
- [x] No product code changed — Critic: only `docs/` and `qa-automation/` changed
- [x] No fixed sleeps — Critic: none found
- [x] Passes alone AND with the whole e2e suite — alone: re-run by the Critic; whole suite: the run above

**Removed checks:** "user-facing selectors" — an API case has no page

**Next:** clean → `lane done` · test wrong → fix the test, `lane review` again · case wrong → amend TEST-CASES.md (gate 2 reopens)
