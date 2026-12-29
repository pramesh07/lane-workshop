# Behavior Spec — T-login-lssyjl: API: log in, ask who is logged in, log out
> Source: task card ACs + docs/features/0005-enhancement-login/tasks/T-login-lssyjl/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1, AC-7, AC-8 [behavior]: log in, get the cookie, and be recognised by it
- Given: a registered account
- When: `POST /api/session` with its email and password, then `GET /api/session` with the cookie, with none, and with a made-up one
- Then: 200 with exactly id, name, email, created_at both times; the cookie is `todo_session`, HttpOnly, SameSite=Lax, Path `/`, 24 hours, not Secure; two logins get different values; the raw value is not in the database; no or unknown cookie is 401 `Not logged in`

## B-2: AC-2, AC-7 [behavior]: every kind of wrong detail gets the same refusal
- Given: a registered account
- When: logging in with a wrong password, an unknown email, a malformed email, or a too short or too long password
- Then: 401 `Incorrect email or password`, no cookie, and nothing submitted or stored in the reply; an unknown email costs the same password check as a wrong password

## B-3: AC-3 [behavior]: email case and surrounding spaces are ignored; password spaces are not
- Given: a registered account
- When: logging in with the email in another case or padded, or with the password padded
- Then: the email variants succeed; the padded password is refused

## B-4: AC-4 [behavior]: a login ends 24 hours after it was made
- Given: a login made at a known time and used in between
- When: asking who is logged in just before, at, and after 24 hours
- Then: 200 just before; 401 at and after

## B-5: AC-4 [behavior]: expired logins are deleted at the next login
- Given: one login older than 24 hours and one newer
- When: anyone logs in
- Then: the expired login is gone from the database; the newer one still works

## B-6: AC-5 [behavior]: logging out ends that login for every copy and no other
- Given: two logins of the same person
- When: `DELETE /api/session` with one cookie, or with no or an unknown cookie
- Then: 204 and the cookie is cleared; a copy of it is 401; the other login still works; without a valid login it is also 204

## B-7: AC-6, AC-7 [behavior]: 422 names the field and does not repeat submitted values
- Given: a registered account
- When: logging in with a missing field, a value that is not text, or a body that is not an object
- Then: 422 naming the field, with no submitted value anywhere in the reply, and no cookie

## B-8: AC-8 [behavior]: the cookie is Secure only when the setting is on
- Given: `SESSION_COOKIE_SECURE` true
- When: logging in and logging out
- Then: the cookie is marked Secure (B-1 covers the default, not Secure)

## B-9: AC-6 [behavior]: a password that is not valid text is refused, not a server error (added after the Critic review)
- Given: a registered account
- When: logging in, with a known or unknown email, with a password containing half of a surrogate pair
- Then: 422 naming the password, without repeating it

## Invariants & non-functional ACs (NOT RED→GREEN cycles)
> An invariant this task introduces is asserted in the test of the behavior above that creates it.
- AC-7 [invariant] — coverage: B-1 (stored cookie value, login reply), B-2 (refusals), B-7 (422 replies)
- AC-8 [invariant] — coverage: B-1 (attributes, not Secure by default), B-8 (Secure)
- AC-9 [e2e] — coverage: smoke check on the running API against PostgreSQL, recorded in verification
