---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "d1c65c7812703d86e4c5977bafe8201e55f89bc6183dc0d76f5f00c4eef438d4"
---
# Exploration storyboard — Task T-qa-user-registration-tc-07 — TC-07: Password length limits are enforced
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-07`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — passwords of 8 and 128 characters were accepted, 7 and 129 were refused
**Case:** [TC-07: Password length limits are enforced](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8117 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I send `POST /api/users` with a 7-character password
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-07-a@example.com","password":"ppppppp"}`
**Saw:** `422`, one `detail` entry: `loc` `["body","password"]`, `msg` `String should have at least 8 characters`
**Verdict:** pass

## Step 2 — When I send it with an 8-character password and a new email
**Did:** `POST /api/users` with the same name, `"email":"qa-tc-07-b@example.com"`, `password` = `p` × 8
**Saw:** `201`, `email` `qa-tc-07-b@example.com`
**Verdict:** pass

## Step 3 — And I send it with a 128-character password and a new email
**Did:** `POST /api/users` with the same name, `"email":"qa-tc-07-c@example.com"`, `password` = `p` × 128
**Saw:** `201`, `email` `qa-tc-07-c@example.com`
**Verdict:** pass

## Step 4 — And I send it with a 129-character password and a new email
**Did:** `POST /api/users` with the same name, `"email":"qa-tc-07-d@example.com"`, `password` = `p` × 129
**Saw:** `422`, one `detail` entry: `loc` `["body","password"]`, `msg` `String should have at most 128 characters`
**Verdict:** pass

## Step 5 — Expected: The 8- and 128-character passwords return status `201`. The 7- and 129-character ones return `422` with one `detail` entry whose `loc` ends with `password`.
**Did:** compared the four replies with the expected result
**Saw:** 8 and 128 characters `201`; 7 and 129 characters `422` with one entry whose `loc` ends with `password`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
