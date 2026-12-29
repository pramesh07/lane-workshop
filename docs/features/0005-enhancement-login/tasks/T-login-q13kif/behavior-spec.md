# Behavior Spec — T-login-q13kif: Web app: login screen, name in the header, log out
> Source: task card ACs + docs/features/0005-enhancement-login/tasks/T-login-q13kif/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1 [behavior]: without a login, the app shows the login screen (Email, Password, Log in), shows no tasks and requests none
- Given:
- When:
- Then:

## B-2: AC-2 [behavior]: logging in shows the board with the person's name and a Log out button in the header; opening the app with a valid login goes straight to the board
- Given:
- When:
- Then:

## B-3: AC-3 [behavior]: a refused login shows the server's message on the login screen and keeps the typed email
- Given:
- When:
- Then:

## B-4: AC-4 [behavior]: the Log in button cannot be pressed again while a login is in progress
- Given:
- When:
- Then:

## B-5: AC-5 [behavior]: logging out returns to the login screen; if the logout request fails, an error toast appears and the board stays open
- Given:
- When:
- Then:

## B-6: AC-6 [behavior]: if the server cannot be reached when the app opens, an error with Retry appears, and Retry asks again
- Given:
- When:
- Then:

## B-7: AC-8 [e2e]: in the running app, a registered person logs in, sees their name, is still logged in after a reload, and logs out
- Given:
- When:
- Then:

## Invariants & non-functional ACs (NOT RED→GREEN cycles)
> Not standalone behaviors to drive. An invariant this task introduces is asserted in
> the test of the behavior above that creates it (state which), at that behavior's RED —
> alone it would pass at RED. `lane red --regression` is only for one that held before
> this task. Non-functional ACs are validated out-of-band (load test, etc.).
- AC-7 [invariant]: existing board and export behavior is unchanged for a logged-in person; existing tests that open the app are updated only so that they start logged in — coverage:

