# Behavior Spec — T-login-lssyjl: API: log in, ask who is logged in, log out
> Source: task card ACs + docs/features/0005-enhancement-login/tasks/T-login-lssyjl/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1 [behavior]: logging in with a registered email and its password returns 200 with the person's id, name, email and creation time and sets the `todo_session` cookie; sending that cookie to `GET /api/session` returns the same person, and without a valid cookie it returns 401 "Not logged in"
- Given:
- When:
- Then:

## B-2: AC-2 [behavior]: a wrong password, an unknown email, an email in an invalid format and a password of a length registration would not allow all get the same 401 "Incorrect email or password" and no cookie; an unknown email in a valid format costs the same password-checking work as a wrong password
- Given:
- When:
- Then:

## B-3: AC-3 [behavior]: case and surrounding spaces in the email are ignored; the password is compared exactly as typed
- Given:
- When:
- Then:

## B-4: AC-4 [behavior]: a login works until just before 24 hours after it was made and is refused from 24 hours on, even if used in between; expired logins are deleted when anyone next logs in
- Given:
- When:
- Then:

## B-5: AC-5 [behavior]: logging out returns 204, clears the cookie and ends that login for every copy of the cookie, while the person's other logins keep working; logging out without a valid login also returns 204
- Given:
- When:
- Then:

## B-6: AC-6 [behavior]: a missing field or a value that is not text gets 422 naming the field, without repeating submitted values
- Given:
- When:
- Then:

## B-7: AC-9 [e2e]: against the running backend and a real database, a person registers, logs in, asks who is logged in and logs out
- Given:
- When:
- Then:

## Invariants & non-functional ACs (NOT RED→GREEN cycles)
> Not standalone behaviors to drive. An invariant this task introduces is asserted in
> the test of the behavior above that creates it (state which), at that behavior's RED —
> alone it would pass at RED. `lane red --regression` is only for one that held before
> this task. Non-functional ACs are validated out-of-band (load test, etc.).
- AC-7 [invariant]: no reply contains the password or its stored form, and the database never holds the raw cookie value — coverage:
- AC-8 [invariant]: the cookie is HttpOnly, SameSite=Lax, Path `/`, lasts 24 hours, and is marked Secure only when `SESSION_COOKIE_SECURE` is true — coverage:

