---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "d910d843a57654337b4637133c30f7d45496227eb1080ce42a3978d64d3e953b"
---
# Exploration storyboard — Task T-qa-user-registration-tc-08 — TC-08: Refusals never repeat the password
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-08`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — none of the refused registrations repeated the password
**Case:** [TC-08: Refusals never repeat the password](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8118 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I have registered `qa-tc-08@example.com`
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-08@example.com","password":"qa-pass-0008"}`
**Saw:** `201`, `email` `qa-tc-08@example.com`
**Verdict:** pass

## Step 2 — When I send `POST /api/users` with the password `Zq7!xyz`, which is too short
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-08-new@example.com","password":"Zq7!xyz"}`
**Saw:** `422`, one `detail` entry: `loc` `["body","password"]`, `msg` `String should have at least 8 characters`; no `Zq7!` in the reply
**Verdict:** pass

## Step 3 — And I send it with the password `Zq7!secret-08` and no name
**Did:** `POST /api/users` `{"email":"qa-tc-08-new@example.com","password":"Zq7!secret-08"}`
**Saw:** `422`, one `detail` entry: `loc` `["body","name"]`, `msg` `Field required`; no `Zq7!` in the reply
**Verdict:** pass

## Step 4 — And I send it with the password `Zq7!secret-08` and the registered email
**Did:** `POST /api/users` `{"name":"QA Tester","email":"qa-tc-08@example.com","password":"Zq7!secret-08"}`
**Saw:** `409` `{"detail":"Email already registered"}`; no `Zq7!` in the reply
**Verdict:** pass

## Step 5 — Expected: The requests return status `422`, `422` and `409`, and the text `Zq7!` appears in none of the replies.
**Did:** searched the full text of the three replies for `Zq7!`
**Saw:** `422`, `422` and `409`; `Zq7!` found in none
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
