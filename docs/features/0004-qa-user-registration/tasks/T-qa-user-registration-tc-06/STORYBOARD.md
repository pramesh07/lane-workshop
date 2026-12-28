---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "32d89c36a9301c01f6a98eff1a63f6a2c46dc49732c736d19b0dbe101141b1cd"
---
# Exploration storyboard — Task T-qa-user-registration-tc-06 — TC-06: Name length limits are enforced
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-06`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — names of 1 and 100 characters were accepted, 101 was refused
**Case:** [TC-06: Name length limits are enforced](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8116 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I send `POST /api/users` with a 1-character name
**Did:** `POST /api/users` `{"name":"n","email":"qa-tc-06-a@example.com","password":"qa-pass-0006"}`
**Saw:** `201`, `name` `n`
**Verdict:** pass

## Step 2 — When I send it with a 100-character name and a new email
**Did:** `POST /api/users` with the same password, `name` = `n` × 100, `"email":"qa-tc-06-b@example.com"`
**Saw:** `201`, `name` returned as the same 100 characters
**Verdict:** pass

## Step 3 — And I send it with a 101-character name and a new email
**Did:** `POST /api/users` with the same password, `name` = `n` × 101, `"email":"qa-tc-06-c@example.com"`
**Saw:** `422`, one `detail` entry: `loc` `["body","name"]`, `msg` `String should have at most 100 characters`
**Verdict:** pass

## Step 4 — Expected: The first two return status `201` with the name as sent. The third returns `422` with one `detail` entry whose `loc` ends with `name`.
**Did:** compared the three replies with the expected result
**Saw:** `201` and `201` with the names as sent; `422` with one entry whose `loc` ends with `name`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
