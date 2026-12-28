---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "7dedd9bec37ec1695562a426007d57dd85c665d5d91b1d6432a6ac7ce3ac381e"
---
# Exploration storyboard — Task T-qa-user-registration-tc-04 — TC-04: Missing field is refused and named
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-04`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — each missing field was refused and named
**Case:** [TC-04: Missing field is refused and named](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8114 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I send `POST /api/users` without `name`
**Did:** `POST /api/users` `{"email":"qa-tc-04@example.com","password":"qa-pass-0004"}`
**Saw:** `422`, one `detail` entry: `loc` `["body","name"]`, `msg` `Field required`
**Verdict:** pass

## Step 2 — When I send it without `email`
**Did:** `POST /api/users` `{"name":"QA Tester","password":"qa-pass-0004"}`
**Saw:** `422`, one `detail` entry: `loc` `["body","email"]`, `msg` `Field required`
**Verdict:** pass

## Step 3 — And I send it without `password`
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-04@example.com"}`
**Saw:** `422`, one `detail` entry: `loc` `["body","password"]`, `msg` `Field required`
**Verdict:** pass

## Step 4 — Expected: Each request returns status `422` with one `detail` entry, whose `loc` ends with the left-out field: `name`, then `email`, then `password`.
**Did:** compared the three replies with the expected result
**Saw:** all `422` with one entry each; `loc` ends with `name`, then `email`, then `password`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
