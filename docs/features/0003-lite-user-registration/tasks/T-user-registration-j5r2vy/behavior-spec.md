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
- Given: no accounts
- When: `POST /api/users` with a padded, mixed-case name and email and a 128-character password with spaces
- Then: 201 with exactly id, name, email, created_at; trimmed and lower-cased values are returned and stored; the stored hash is not the password, differs for a second user with the same password, and matches only the full original

## B-2: AC-2 [behavior]: an email that already has an account, in any letter case or with surrounding spaces, gets 409 `Email already registered`, also when the conflict only appears at save time; the first account is unchanged
- Given: an account for ana@example.com
- When: registering the same email exactly, in another case, or padded with spaces
- Then: 409 `Email already registered` without password or hash; still one account, unchanged; a new email then still registers

## B-3: AC-3 [behavior]: a missing or invalid name, email or password gets 422 naming the field, and nothing is stored
- Given: no accounts
- When: registering with each field missing, or out of its limits, or a malformed email
- Then: 422 whose `loc` names the field, nothing stored; values exactly on the limits get 201

## B-4: AC-4 [behavior]: no 422 reply repeats submitted values, including the password
- Given: no accounts
- When: a registration containing a valid-looking password is refused for any field, or because the body is not an object
- Then: 422 with type, loc and msg, and no submitted value anywhere in the reply

## B-5: AC-5 [invariant]: refusing a duplicate causes no database error
- Given: an account for ana@example.com
- When: registering the same email again
- Then: 409, and the database reports no error, so its server log has no failed statement containing the new hash

## B-6: AC-2 [behavior]: letter case is ignored for Greek sigma, which has two lower-case forms
- Given: an account for ΟΣ@example.com
- When: registering οσ@example.com or ος@example.com
- Then: 409

## B-7: AC-1 + AC-2 [behavior]: an email's domain is never changed to a different domain
- Given: βόλος.com and βόλοσ.com, which are different domains
- When: registering info@ at each of them
- Then: both get 201, each returned with the domain that was sent

## Smoke (no RED/GREEN cycle): AC-7 [e2e]: registration on the running app with PostgreSQL, including two simultaneous requests

## Invariants & non-functional ACs (NOT RED→GREEN cycles)
> Not standalone behaviors to drive. An invariant this task introduces is asserted in
> the test of the behavior above that creates it (state which), at that behavior's RED —
> alone it would pass at RED. `lane red --regression` is only for one that held before
> this task. Non-functional ACs are validated out-of-band (load test, etc.).
- AC-5 [invariant]: the password and its hash appear in no reply and in no log — coverage: B-1, B-4 and B-5 tests, and the smoke check of the PostgreSQL log; the engine hides statement parameters, asserted in B-1
- AC-6 [invariant]: existing endpoints, including their 422 replies, are unchanged — coverage: B-4 test asserts a tasks 422 still has its usual shape

