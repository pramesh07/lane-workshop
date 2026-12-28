# Behavior Spec — T-user-registration-j5r2vy: Register an account
> Source: task card ACs + docs/features/0003-lite-user-registration/tasks/T-user-registration-j5r2vy/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1 [behavior]: registering returns 201 with exactly `id`, `name`, `email`, `created_at`; name and email are trimmed and email is lower-cased; the stored password is a salted slow hash of the whole password exactly as sent
- Given:
- When:
- Then:

## B-2: AC-2 [behavior]: an email that already has an account, in any letter case or with surrounding spaces, gets 409 `Email already registered`, also when the conflict only appears at save time; the first account is unchanged
- Given:
- When:
- Then:

## B-3: AC-3 [behavior]: a missing or invalid name, email or password gets 422 naming the field, and nothing is stored
- Given:
- When:
- Then:

## B-4: AC-4 [behavior]: no 422 reply repeats submitted values, including the password
- Given:
- When:
- Then:

## B-5: AC-7 [e2e]: on the running app with PostgreSQL, registering works, the stored password is unreadable, the same email in another case is refused, and two simultaneous registrations give one 201 and one 409
- Given:
- When:
- Then:

## Invariants & non-functional ACs (NOT RED→GREEN cycles)
> Not standalone behaviors to drive. An invariant this task introduces is asserted in
> the test of the behavior above that creates it (state which), at that behavior's RED —
> alone it would pass at RED. `lane red --regression` is only for one that held before
> this task. Non-functional ACs are validated out-of-band (load test, etc.).
- AC-5 [invariant]: the password and its hash appear in no reply and in no log — coverage:
- AC-6 [invariant]: existing endpoints, including their 422 replies, are unchanged — coverage:

