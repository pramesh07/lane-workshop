# Product — TODO Board

> Absolute truth of the current product. Update when the product meaningfully changes.
> Human-maintained — `lane fold` does not write to this file.

## What it is
A Jira-style TODO board: a single web page where tasks are cards moved across four status columns by drag-and-drop (`README.md`).

## Who uses it
There are no accounts, roles or permissions in the code: anyone who can reach the app or its API sees and changes the same one board. Who the intended audience is (personal, team, workshop demo) is not stated in the repo.

## What it does
- Shows one board with the columns To Do, In Progress, In Review and Done, each with a task count, and a total count in the header.
- Creates a task from the header button (defaults to To Do) or from a column's add button (defaults to that column).
- Edits a task's title, description and status in a dialog.
- Deletes a task after a confirmation; deletion is permanent.
- Drags a task to reorder it within a column or move it to another column; the order is saved.
- Reports failures: toasts for create, edit, move and delete; a full-page Retry screen if the board cannot load.

### Domain vocabulary
| Term | Meaning |
|---|---|
| Task | The only entity: title (1–200 characters), optional description, status, position, timestamps. |
| Status | One of `todo`, `in_progress`, `in_review`, `done`. A column is a status. |
| Position | A decimal number giving a task's order inside its column; lower is higher up. |
| Move | A change of status and position together, as done by drag-and-drop. |

## What it doesn't do
Absent from the code today (whether each is deliberately out of scope is unconfirmed):
- Authentication, users, assignees or permissions.
- More than one board, or projects.
- Custom columns or statuses.
- Due dates, priorities, labels, comments or attachments.
- Search, filtering or pagination.
- Live updates between browsers.
- Undo, archive or history.
