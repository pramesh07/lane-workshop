---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "eaed8e2e5555092118bf50b2ed55bad180c61cdeac2dee4ad40a42e5eaa439b1"
---
# Test Plan 0004 — User registration API
**Source PRD:** docs/features/0003-lite-user-registration/INTENT.md (sha256 d468e1442d9a)
**Source TSD:** docs/features/0003-lite-user-registration/DESIGN.md (sha256 be20cb9a528b)

**Is the feature already built?** (tick exactly one)
- [ ] No — the dev team will build it (each QA task waits for the dev tasks to land)
- [x] Yes — it is already on trunk (QA explores now)
**Answer:** Yes — the only task of 0003 has landed on qa-flow

**Plan depth:** minimal — one endpoint and one story, every signed requirement is directly testable; cases call the real API with a mock database, so no real data is touched

> Gate 1. Written from the PRD, never from the code. `minimal` = only the lines above;
> `full` = the sections below too. How to fill it: `.lane/assists/qa-test-plan.md`.
