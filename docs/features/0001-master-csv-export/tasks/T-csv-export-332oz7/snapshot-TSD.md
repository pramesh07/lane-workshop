## TSD S-0001.01 — Export the board to a CSV file  (PRD §S-0001.01)
| Aspect | Spec |
|--------|------|
| Interfaces | `GET /api/tasks/export` takes no parameters. Success is 200 with `Content-Type: text/csv; charset=utf-8` and `Content-Disposition: attachment; filename="todo-board.csv"`. The path is never read as a task id. Existing endpoints are unchanged. The frontend API client is the only frontend code that calls it. |
| Data / State | Reads every task; writes nothing; no schema change. Header row, in order: `Title`, `Description`, `Status`, `Created (UTC)`, `Updated (UTC)`. |
| Behavior | One row per task after the header. Order: To Do, In Progress, In Review, Done; within a status by ascending position, ties by creation time, oldest first. Status reads `To Do`, `In Progress`, `In Review` or `Done`. Dates read `YYYY-MM-DD HH:MM:SS` in UTC. A missing description is an empty cell. No tasks gives the header row only. An Export button in the board header downloads `todo-board.csv`, including when the board is empty, and cannot be pressed again while an export is in progress. If the request fails, an error toast appears, no file is saved and the board is unchanged. |
| Access | Anyone who can reach the API, the same as listing tasks (the app has no authentication). |
| Boundaries | The database (stored tasks) and the browser's file download. |
| Tests | unit: row content, status names, date format, ordering and ties, empty board. integration: the endpoint's status, headers and body; the button saving the file, and the toast on failure. smoke: against the running app with a real database, press Export and check the downloaded file. |
