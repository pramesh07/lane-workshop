---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "4ae401093de9df431bea3042f83dad04fc5399ff02a59d81221d5fd7360efe53"
---
# Exploration storyboard — Task T-qa-user-registration-tc-05 — TC-05: Invalid email is refused
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-05`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — all three invalid emails were refused, naming the email field
**Case:** [TC-05: Invalid email is refused](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8115 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I send `POST /api/users` with the email `qa-tc-05`
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-05","password":"qa-pass-0005"}`
**Saw:** `422`, one `detail` entry: `loc` `["body","email"]`, `msg` `Value error, Enter a valid email address`
**Verdict:** pass

## Step 2 — When I send it with the email `qa-tc-05@`
**Did:** `POST /api/users` with the same name and password, `"email":"qa-tc-05@"`
**Saw:** `422`, one `detail` entry: `loc` `["body","email"]`, `msg` `Value error, Enter a valid email address`
**Verdict:** pass

## Step 3 — And I send it with the email `qa tc 05@example.com`
**Did:** `POST /api/users` with the same name and password, `"email":"qa tc 05@example.com"`
**Saw:** `422`, one `detail` entry: `loc` `["body","email"]`, `msg` `Value error, Enter a valid email address`
**Verdict:** pass

## Step 4 — Expected: Each request returns status `422` with one `detail` entry whose `loc` ends with `email`.
**Did:** compared the three replies with the expected result
**Saw:** all `422` with one entry each; `loc` ends with `email`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
