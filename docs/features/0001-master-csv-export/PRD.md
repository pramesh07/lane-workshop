---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
approved_sha256: "03cfa88a09f9697b86b05dda8f544b6a18579befa7ecfa9aa2d2c6e94d8f3232"
---
# PRD 0001 — CSV export of the board
> User stories + acceptance criteria + success metrics. Signed off by PM + SA + DS.
> Feature-scoped (LANE §8): one PRD per feature/milestone, under docs/features/<FEAT>-<slug>/.

**Source:** the discovery document 0001 (BRIEFING.md): people cannot get tasks out of the app to report on and share progress.
**Parent:**

---

## Story S-0001.01 — Export the board to a CSV file
As a board user I want to downlghghoad every task as a CSV file so that I can report on and share progress.

**Acceptance criteria:** (tag each: `behavior` | `invariant` | `non-functional` | `e2e`)
- [ ] AC-1 [e2e] — Clicking the Export button in the board header downloads a file with a `.csv` name.
- [ ] AC-2 [behavior] — The file has a header row and then exactly one row for every task in all four columns.
- [ ] AC-3 [behavior] — Each row gives title, description, status, created date and updated date; status reads as the column name (for example "In Progress"), and a missing description is an empty cell.
- [ ] AC-4 [behavior] — Rows follow board order: To Do, In Progress, In Review, Done, then top to bottom within each column.
- [ ] AC-5 [behavior] — With no tasks, the download contains only the header row.
- [ ] AC-6 [behavior] — If the export fails, an error message is shown and no file is downloaded.

**Success metric:** a user gets the whole board into a spreadsheet in one click, with no manual copying.

## Story S-0001.02 — Open the file correctly and safely
As a person receiving the export I want it to open cleanly in a spreadsheet so that I can trust what I read.

**Acceptance criteria:**
- [ ] AC-1 [e2e] — An exported file opened in Excel or Google Sheets shows each task in one row with the values in the right columns.
- [ ] AC-2 [behavior] — Commas, double quotes, line breaks and non-English text in a title or description are preserved.
- [ ] AC-3 [invariant] — Task text is never run as a spreadsheet formula, including text starting with `=`, `+`, `-` or `@`.

**Success metric:** no export opens with shifted columns, garbled characters or an executed formula.

---

## Out of scope
- CSV import.
- Choosing columns, statuses or fields; filtering.
- Other formats (Excel, JSON, PDF).
- Scheduled or emailed exports.
- Authentication or per-user restrictions.
