---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "46bee900fb1451146e8ad1ce829ab1b6092d0a4c835cfe5a47f1ade1f44cf701"
---
# Exploration storyboard — Task T-qa-user-registration-tc-11 — TC-11: Tasks still work without an account
> The frozen case (`snapshot-TSD.md`) walked once, step by step — a screenshot for every step
> (UI), the request and response (API). QA signs
> it (`lane approve T-qa-user-registration-tc-11`) once the Outcome is PASS; the QA report then names its sha256. How to explore: `.lane/assists/qa-storyboard.md`.

**Outcome:** PASS — the tasks API created, listed, refused and deleted without an account
**Case:** [TC-11: Tasks still work without an account](snapshot-TSD.md) · **Report:** [verification.md](verification.md)
**Type:** API
**Explored-At:** 0c3df448e0a4c88f2cfa1956b221d7208ee3726f (qa-flow)
**Source:** 0003-lite-user-registration — dev tasks landed: T-user-registration-j5r2vy
**Environment:** http://localhost:8121 · curl 8.7.1 · no browser (API case) · Claude Code + curl; real API with a mock database (new SQLite file for this case)

## Step 1 — Given I send `POST /api/tasks` with the title `qa-tc-11-open` and no credentials
**Did:** `POST /api/tasks` `{"title":"qa-tc-11-open"}`, no credentials
**Saw:** `201`, `title` `qa-tc-11-open`
**Verdict:** pass

## Step 2 — When I send `GET /api/tasks`
**Did:** `GET /api/tasks`
**Saw:** `200`, the list contains `qa-tc-11-open`
**Verdict:** pass

## Step 3 — And I send `POST /api/tasks` with an empty title
**Did:** `POST /api/tasks` `{"title":""}`
**Saw:** `422`, `loc` `["body","title"]`
**Verdict:** pass

## Step 4 — And I send `DELETE /api/tasks/{id}` for the created task
**Did:** `DELETE /api/tasks/{id}` with the id from step 1
**Saw:** `204`, empty body
**Verdict:** pass

## Step 5 — Expected: The requests return status `201`, `200`, `422` and `204` in that order, and the list contains `qa-tc-11-open`.
**Did:** compared the four replies with the expected result
**Saw:** `201`, `200`, `422`, `204` in that order; the list contained `qa-tc-11-open`
**Verdict:** pass

## If not PASS
**Classification:** —
**Bug:** none
**Obstacles:** none

> The e2e is NOT written while exploring. PASS (committed) → the e2e and the report.
> FAIL / BLOCKED → stop; the assist says what happens next.

## Evidence
none — API case: each step's request and response are above
