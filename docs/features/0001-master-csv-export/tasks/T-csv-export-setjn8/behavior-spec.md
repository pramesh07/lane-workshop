# Behavior Spec — T-csv-export-setjn8: Backend: export the board as CSV
> Source: task card ACs + docs/features/0001-master-csv-export/tasks/T-csv-export-setjn8/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1 + AC-4 [behavior]: empty board downloads as a header-only file
- Given: no tasks
- When: `GET /api/tasks/export`
- Then: 200, `text/csv; charset=utf-8`, attachment `todo-board.csv`, body is the header row only

## B-2: AC-2 [behavior]: one row per task with status names, UTC dates and empty cells for missing descriptions
- Given: a task without a description, with timestamps in a non-UTC zone, and one task in each other status
- When: `GET /api/tasks/export`
- Then: one row each; status reads as the column name, dates as `YYYY-MM-DD HH:MM:SS` in UTC, the missing description is an empty cell

## B-3: AC-3 [behavior]: rows ordered by column, then position, ties oldest first
- Given: tasks stored out of order, two of them sharing a status and position
- When: `GET /api/tasks/export`
- Then: rows run To Do, In Progress, In Review, Done, then ascending position, the older of the tie first

## Smoke (no RED/GREEN cycle): AC-5 [e2e]: requesting the endpoint on the running app downloads the board
