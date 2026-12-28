---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "8b65679a3a15d99b15abfc8158ec5e745081840eb5263facd6513eec28ba0cfc"
---
# Exploration storyboard — Task T-qa-user-registration-tc-03 — TC-03: Letter case and spaces do not allow duplicates
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-03`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — the same email in capitals and with spaces was refused both times
**Case:** [TC-03: Letter case and spaces do not allow duplicates](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8113 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I have registered `qa-tc-03@example.com`
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-03@example.com","password":"qa-pass-0003"}`
**Saw:** `201`, `email` `qa-tc-03@example.com`
**Verdict:** pass

## Step 2 — When I send `POST /api/users` with the email `QA-TC-03@EXAMPLE.COM`
**Did:** `POST /api/users` with the same name and password, `"email":"QA-TC-03@EXAMPLE.COM"`
**Saw:** `409` `{"detail":"Email already registered"}`
**Verdict:** pass

## Step 3 — And I send it again with the email `  qa-tc-03@example.com  `
**Did:** `POST /api/users` with the same name and password, `"email":"  qa-tc-03@example.com  "`
**Saw:** `409` `{"detail":"Email already registered"}`
**Verdict:** pass

## Step 4 — Expected: Both later requests return status `409` and `detail` `Email already registered`.
**Did:** compared the two later replies with the expected result
**Saw:** both `409` with `detail` `Email already registered`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
