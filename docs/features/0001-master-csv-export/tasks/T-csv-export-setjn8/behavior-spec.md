# Behavior Spec — T-csv-export-setjn8: Backend: export the board as CSV
> Source: task card ACs + docs/features/0001-master-csv-export/tasks/T-csv-export-setjn8/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1 [behavior]: `GET /api/tasks/export` returns 200, `text/csv; charset=utf-8`, as an attachment named `todo-board.csv`; the path is not read as a task id
- Given:
- When:
- Then:

## B-2: AC-2 [behavior]: the file has the header `Title, Description, Status, Created (UTC), Updated (UTC)` and one row per task; status reads as the column name, dates as `YYYY-MM-DD HH:MM:SS` in UTC, a missing description as an empty cell
- Given:
- When:
- Then:

## B-3: AC-3 [behavior]: rows are ordered To Do, In Progress, In Review, Done, then by position, ties oldest first
- Given:
- When:
- Then:

## B-4: AC-4 [behavior]: with no tasks the file holds the header row only
- Given:
- When:
- Then:

## B-5: AC-5 [e2e]: requesting the endpoint on the running app downloads the board
- Given:
- When:
- Then:

