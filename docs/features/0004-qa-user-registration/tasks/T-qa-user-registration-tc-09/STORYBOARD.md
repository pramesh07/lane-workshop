---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "e9957702adb20632ad06ac19b7919cb115ac030ca846415f3f59808335b2eba1"
---
# Exploration storyboard — Task T-qa-user-registration-tc-09 — TC-09: Blank name is refused
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-09`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — a name of three spaces was refused, naming the name field
**Case:** [TC-09: Blank name is refused](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8119 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given no account uses `qa-tc-09@example.com`
**Did:** started the API on a new, empty mock database
**Saw:** the API was running with no accounts registered
**Verdict:** pass

## Step 2 — When I send `POST /api/users` with a name of three spaces
**Did:** `POST /api/users` `{"name":"   ","email":"qa-tc-09@example.com","password":"qa-pass-0009"}`
**Saw:** `422`
**Verdict:** pass

## Step 3 — And I read the reply's status and body
**Did:** read the reply to that request
**Saw:** `422`, one `detail` entry: `loc` `["body","name"]`, `msg` `String should have at least 1 character`
**Verdict:** pass

## Step 4 — Expected: Status `422` with one `detail` entry whose `loc` ends with `name`.
**Did:** compared that reply with the expected result
**Saw:** `422` with one entry whose `loc` ends with `name`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
