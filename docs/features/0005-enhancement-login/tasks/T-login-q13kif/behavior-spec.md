# Behavior Spec — T-login-q13kif: Web app: login screen, name in the header, log out
> Source: task card ACs + docs/features/0005-enhancement-login/tasks/T-login-q13kif/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1, AC-7 — opening without a login shows the login screen and requests no tasks
- Given: the server says nobody is logged in
- When: the app opens
- Then: the login screen appears with Email, Password and Log in; no task is shown and the task list is never requested. The existing export tests, now opening the app logged in, still pass

## B-2: AC-2 — opening with a valid login goes straight to the board, with the person's name in the header
- Given: the browser holds a valid login
- When: the app opens
- Then: the board appears with its tasks and the person's name in the header, without the login screen; the request asks the browser to send its cookie

## B-3: AC-2 — logging in sends the typed details and shows the board with the name
- Given: the login screen is open
- When: the person types their email and password and presses Log in
- Then: exactly those details are sent once to `POST /api/session`, and the board appears with the name from the reply

## B-4: AC-3 — a refused login shows the server's message and keeps the typed email
- Given: the login screen is open
- When: a login is refused (also for an email in an invalid format), or the server cannot be reached
- Then: the message appears on the login screen, the typed email is kept, and no board is shown

## B-5: AC-4 — Log in cannot be pressed again while a login is in progress
- Given: a login has been sent and not yet answered
- When: the person presses Log in again
- Then: the button is disabled and no second login is sent; after a refusal it can be pressed again

## B-6: AC-2, AC-5 — Log out in the header returns to the login screen
- Given: a logged-in person has the board open
- When: they press Log out in the header
- Then: `DELETE /api/session` is sent, the login screen appears and no task is shown

## B-7: AC-5 — a failed logout shows an error toast and the board stays open
- Given: a logged-in person has the board open
- When: they press Log out and the server answers with an error or cannot be reached
- Then: an error toast shows the message, and the board stays open with its tasks and the name

## B-8: AC-6 — an unreachable server on opening shows an error with Retry, and Retry asks again
- Given: the server cannot be reached, or answers with an error other than "Not logged in"
- When: the app opens, and then the person presses Retry
- Then: the message and Retry appear instead of the login screen or board, and no tasks are requested; Retry asks again and shows the board or the login screen according to the new answer

## B-9: AC-2, AC-5 — the name and Log out stay available when the tasks cannot be loaded (found by the Critic)
- Given: a logged-in person, and a server that fails to return the tasks
- When: the board opens, and then the person presses Log out
- Then: the error with Retry appears below a header with the name and Log out, without Export, New tasks or a task count; Log out returns to the login screen

## Invariants & non-functional ACs (NOT RED→GREEN cycles)
> Not standalone behaviors to drive. An invariant this task introduces is asserted in
> the test of the behavior above that creates it (state which), at that behavior's RED —
> alone it would pass at RED. `lane red --regression` is only for one that held before
> this task. Non-functional ACs are validated out-of-band (load test, etc.).
- AC-7 [invariant]: existing board and export behavior is unchanged for a logged-in person; existing tests that open the app are updated only so that they start logged in — coverage: the existing export tests, which open the app logged in from B-1 on.
- AC-8 [e2e]: smoke check in a real browser against the running app; recorded in verification.
