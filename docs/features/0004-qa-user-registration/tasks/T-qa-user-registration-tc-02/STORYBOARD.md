---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "cd8b4ee7e5fe74c7df100d3ddf6640fc69ee1b0eb394350df2e3138c046da742"
---
# Exploration storyboard — Task T-qa-user-registration-tc-02 — TC-02: Same email cannot register twice
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-02`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — the second registration with the same email was refused with 409
**Case:** [TC-02: Same email cannot register twice](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8112 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I have registered `qa-tc-02@example.com` with the name `First`
**Did:** `POST /api/users` `{"name":"First","email":"qa-tc-02@example.com","password":"qa-pass-0002"}`
**Saw:** `201`, `name` `First`, `email` `qa-tc-02@example.com`
**Verdict:** pass

## Step 2 — When I send `POST /api/users` again with the same email, the name `Second` and another password
**Did:** `POST /api/users` `{"name":"Second","email":"qa-tc-02@example.com","password":"qa-pass-9002"}`
**Saw:** `409` `{"detail":"Email already registered"}`
**Verdict:** pass

## Step 3 — Expected: Status `409` and body `{"detail":"Email already registered"}`.
**Did:** compared the second reply with the expected result
**Saw:** `409` `{"detail":"Email already registered"}`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
