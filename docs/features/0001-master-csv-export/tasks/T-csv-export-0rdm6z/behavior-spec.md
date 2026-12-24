# Behavior Spec — T-csv-export-0rdm6z: Frontend: Export button
> Source: task card ACs + docs/features/0001-master-csv-export/tasks/T-csv-export-0rdm6z/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1 [behavior]: pressing Export in the board header saves a file named `todo-board.csv` with the content the server returned, also when the board is empty
- Given: the board is open, with tasks or with none
- When: the user presses Export in the board header
- Then: a file named `todo-board.csv` is saved holding exactly the content the server returned

## B-2: AC-2 [behavior]: while an export is in progress the button cannot be pressed again
- Given: an export that has not finished yet
- When: the user presses Export again
- Then: no second export starts, and the button can be pressed again once the first one finishes

## B-3: AC-3 [behavior]: if the request fails, an error toast appears, no file is saved and the board is unchanged
- Given: a board with a task, and an export request that fails (error status or network error)
- When: the user presses Export
- Then: an error toast appears, no file is saved, the task is still on the board and Export can be pressed again

## B-4: AC-4 [e2e]: a user clicks Export in the running app and gets the CSV file
- Given:
- When:
- Then:

