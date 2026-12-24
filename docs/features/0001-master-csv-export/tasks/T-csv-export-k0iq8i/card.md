---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
approved_sha256: "cc2941a831156f5e66144b2c9b43d9ca97899253ae4a3b08419f68276644525b"
---
## Task T-csv-export-k0iq8i — Backend: make the file open correctly and safely
**Parent:** story S-0001.02 · feature 0001 (docs/features/0001-master-csv-export/ — its BRIEFING.md + PRD.md + TSD.md)
**Slice:** the exported file survives special characters and cannot run task text as a formula, with its tests.
**Acceptance criteria:** (tag each `behavior`/`invariant`/`non-functional`/`e2e`; behavior ACs = observable outcome through an interface — NO "calls X / saves to table Y / uses lib Z")
- [ ] AC-1 [behavior]: the file is UTF-8 with a byte-order mark, CRLF row endings and RFC 4180 quoting
- [ ] AC-2 [behavior]: commas, double quotes, line breaks and non-English text read back exactly as stored
- [ ] AC-3 [invariant]: a title or description beginning with `=`, `+`, `-`, `@`, tab or carriage return is prefixed with `'` in the file; the stored task is unchanged
- [ ] AC-4 [behavior]: long text is not truncated
- [ ] AC-5 [e2e]: a file exported from the running app opens in Excel or Google Sheets with each value in its column and no formula run
**End-to-end AC:** AC-5 [e2e] — a file exported from the running app opens in Excel or Google Sheets.
**Tests:** AC-3, AC-1, AC-2, AC-4
<!-- exception: Tests: N/A — reason: config | scaffolding | spike | tooling | integration.  Tests: refactor — <what stays green> for behaviour-preserving work (lane proves pass→pass) -->
**Test scope:** backend/tests/   ← documentation: where this task's OWN tests live. Scope is NOT configured — red/green scope to the changed test files and `verify` derives it from the RED commits (ADR-0002); `review` runs the FULL suite. This line is a human pointer only.
<!-- approval: written by `lane approve` as frontmatter (approved_by/at/sha256) after a human confirms — never hand-edit -->
**Done =** reviewable PR, all tests pass, links to chain. One PR per task (default).
