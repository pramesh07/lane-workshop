---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-22"
approved_sha256: "53f97a482bb51ecaaf47d15efe86f8bab98be706d5e92b4e660c8d971227fa85"
---
# TSD 0001 — CSV export of the board
> Behavior + contracts ONLY. Never name the library/method/pattern (over-spec = defeats spec-first).
> One section per PRD story. Critic anchors to this as the external executable spec.
> Story IDs are S-<FEAT>.nn — the <FEAT> prefix is what resolves this folder (docs/features/<FEAT>-*/),
> so the `## TSD S-<FEAT>.nn` header below must match the story ID exactly.

## TSD S-0001.01 — Export the board to a CSV file  (PRD §S-0001.01)
| Aspect | Spec |
|--------|------|
| Interfaces | `GET /api/tasks/export` takes no parameters. Success is 200 with `Content-Type: text/csv; charset=utf-8` and `Content-Disposition: attachment; filename="todo-board.csv"`. The path is never read as a task id. Existing endpoints are unchanged. The frontend API client is the only frontend code that calls it. |
| Data / State | Reads every task; writes nothing; no schema change. Header row, in order: `Title`, `Description`, `Status`, `Created (UTC)`, `Updated (UTC)`. |
| Behavior | One row per task after the header. Order: To Do, In Progress, In Review, Done; within a status by ascending position, ties by creation time, oldest first. Status reads `To Do`, `In Progress`, `In Review` or `Done`. Dates read `YYYY-MM-DD HH:MM:SS` in UTC. A missing description is an empty cell. No tasks gives the header row only. An Export button in the board header downloads `todo-board.csv`, including when the board is empty, and cannot be pressed again while an export is in progress. If the request fails, an error toast appears, no file is saved and the board is unchanged. |
| Access | Anyone who can reach the API, the same as listing tasks (the app has no authentication). |
| Boundaries | The database (stored tasks) and the browser's file download. |
| Tests | unit: row content, status names, date format, ordering and ties, empty board. integration: the endpoint's status, headers and body; the button saving the file, and the toast on failure. smoke: against the running app with a real database, press Export and check the downloaded file. |

## TSD S-0001.02 — Open the file correctly and safely  (PRD §S-0001.02)
| Aspect | Spec |
|--------|------|
| Interfaces | The file returned by `GET /api/tasks/export`. |
| Data / State | UTF-8 starting with a byte-order mark; comma-separated; CRLF row endings; standard CSV quoting (RFC 4180): a value containing a comma, double quote or line break is quoted, and inner double quotes are doubled. |
| Behavior | Reading the file as CSV returns each title and description exactly as stored, with one exception: a value beginning with `=`, `+`, `-`, `@`, tab or carriage return is prefixed with a single quote (`'`) so a spreadsheet treats it as text. The prefix applies to the exported file only; stored tasks are not changed. Text is never truncated, although a spreadsheet may itself cut a cell longer than 32,767 characters. |
| Access | Same as S-0001.01. |
| Boundaries | Spreadsheet applications (Excel, Google Sheets). |
| Tests | unit: commas, quotes, line breaks, non-English text, and each formula-leading character in title and description. integration: reading the endpoint's response back as CSV returns the stored values. smoke: open an exported file containing those cases in Excel or Google Sheets. |
