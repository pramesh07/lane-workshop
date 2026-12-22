---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
approved_sha256: "850d8401e3c3183a90218b8ecd7f3dfc31ae84ade6bae1f92aeaf9201e041775"
---
## Task T-csv-export-332oz7 — Set up backend and frontend test runners
**Parent:** story S-0001.01 · feature 0001 (docs/features/0001-master-csv-export/ — its BRIEFING.md + PRD.md + TSD.md)
**Slice:** bootstrap only: pytest for the backend, Vitest for the frontend, and LANE configured to run both. No product behaviour.
**Acceptance criteria:** (tag each `behavior`/`invariant`/`non-functional`/`e2e`; behavior ACs = observable outcome through an interface — NO "calls X / saves to table Y / uses lib Z")
- [ ] AC-1 [behavior]: the backend test command runs a trivial passing test without a running database
- [ ] AC-2 [behavior]: the frontend test command runs a trivial passing test
- [ ] AC-3 [behavior]: LANE runs each tier with its own runner from a fresh checkout, and reports how many tests ran
**End-to-end AC:** N/A — no user-facing behaviour.
**Tests:** N/A — tooling: there is no product behaviour to assert.
<!-- exception: Tests: N/A — reason: config | scaffolding | spike | tooling | integration.  Tests: refactor — <what stays green> for behaviour-preserving work (lane proves pass→pass) -->
**Test scope:** the two trivial tests   ← documentation: where this task's OWN tests live. Scope is NOT configured — red/green scope to the changed test files and `verify` derives it from the RED commits (ADR-0002); `review` runs the FULL suite. This line is a human pointer only.
<!-- approval: written by `lane approve` as frontmatter (approved_by/at/sha256) after a human confirms — never hand-edit -->
**Done =** reviewable PR, all tests pass, links to chain. One PR per task (default).
