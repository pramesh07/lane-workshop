---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "97bb4a72386fc7b3a39b9d4bcb65e029350d8a99765ca2d2f1f092527e33d6f6"
---
# Exploration storyboard — Task T-qa-user-registration-tc-10 — TC-10: Corrected registration succeeds after a refusal
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-10`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — the corrected registration succeeded with the same email
**Case:** [TC-10: Corrected registration succeeds after a refusal](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8120 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I send `POST /api/users` with the password `short`
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-10@example.com","password":"short"}`
**Saw:** a reply refusing the password: `loc` `["body","password"]`
**Verdict:** pass

## Step 2 — And it is refused with status `422`
**Did:** read the status of that reply
**Saw:** `422`
**Verdict:** pass

## Step 3 — When I send it again with the same email and the password `qa-pass-0010`
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-10@example.com","password":"qa-pass-0010"}`
**Saw:** `201`, `email` `qa-tc-10@example.com`
**Verdict:** pass

## Step 4 — Expected: The second request returns status `201` with the email `qa-tc-10@example.com`.
**Did:** compared the second reply with the expected result
**Saw:** `201` with `email` `qa-tc-10@example.com`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
