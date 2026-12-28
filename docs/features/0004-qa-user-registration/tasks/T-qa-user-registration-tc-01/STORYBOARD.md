---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "9fd06d32b323588b8dccb2ca365715fe23cc8c19f619a7c5ae2f8110a0759f26"
---
# Exploration storyboard — Task T-qa-user-registration-tc-01 — TC-01: Registering creates an account
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-01`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — the account was created and the reply had only the four expected fields, tidied
**Case:** [TC-01: Registering creates an account](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8111 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given no account uses `qa-tc-01@example.com`
**Did:** started the API on a new, empty mock database
**Saw:** the API was running with no accounts registered
**Verdict:** pass

## Step 2 — When I send `POST /api/users` with the Input Data
**Did:** `POST /api/users` `{"name":"  QA Tester  ","email":" QA-TC-01@Example.com ","password":"qa-pass-0001"}`
**Saw:** `201`
**Verdict:** pass

## Step 3 — And I read the reply's status and body
**Did:** read the reply to that request
**Saw:** `201` with `id`, `name` `QA Tester`, `email` `qa-tc-01@example.com` and `created_at`
**Verdict:** pass

## Step 4 — Expected: Status `201`. The body has exactly `id`, `name`, `email` and `created_at`; `name` is `QA Tester` and `email` is `qa-tc-01@example.com`.
**Did:** compared that reply with the expected result
**Saw:** `201`; exactly the fields `id`, `name`, `email`, `created_at`; `name` `QA Tester`; `email` `qa-tc-01@example.com`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
