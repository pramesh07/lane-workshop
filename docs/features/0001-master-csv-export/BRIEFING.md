---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
approved_sha256: "af50f661adae1d3508ede7fcd4cc025da7a1a08600721b87ec98ccdb1836e93c"
---
# Briefing 0001 — CSV export of the board
> Scratch pad — flesh the idea out before committing to a PRD.
> ★ Gate: stakeholder (PM / SA / client) approves before any PRD work begins.
> Approve by running `lane approve` — lane writes the stamp after your y/N confirm.
> Do NOT edit the frontmatter fields by hand; a hand-typed stamp does not count.

## Why
People using the TODO Board have no way to get its tasks out of the app. They want to open them in Excel or Google Sheets to report on and share progress.

## Hypothesis
An Export button in the board header downloads a CSV file of every task. The backend generates the file through a new API route, and the frontend triggers the download. The feature has both backend and frontend tasks.

## Mocks / references
- No mocks. The button sits in the header next to the existing new-task button.

## Scope hints
**Probably in:**
- **Whole board:** every task in all four columns, in board order.
- **Export button and backend route:** the header button downloads a file the backend generates.
- **Columns:** title, description, status (as the column name), created date, updated date.
- **Opens correctly in Excel and Sheets:** commas, quotes, line breaks and non-English text preserved.
- **Safe to open:** task text is never run as a spreadsheet formula.

**Probably out:**
- CSV import.
- Choosing which columns, statuses or fields to export; filtering.
- Other formats (Excel, JSON, PDF).
- Scheduled or emailed exports.
- Authentication or per-user restrictions (the app has none today).

## Open questions
<!-- Must be resolved before PRD. Delete each line when answered. -->
- None. The columns and ordering above are proposed defaults: change them before approving if they are wrong.

## Approval
Run `lane approve` — lane stamps the frontmatter (name, date, content hash) after you confirm.
Editing this file after approval invalidates the stamp and reopens the gate.
