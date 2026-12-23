# Behavior Spec — T-csv-export-k0iq8i: Backend: make the file open correctly and safely
> Source: task card ACs + docs/features/0001-master-csv-export/tasks/T-csv-export-k0iq8i/snapshot-TSD.md
> One test at a time. B-1 = tracer bullet. Never write B-N+1 before B-N is GREEN.
> Fill a behavior's Given/When/Then JUST BEFORE you `lane red` it — `lane red` checks
> only the behavior it's about to prove, so later B-N may stay stubs until their turn.
> B-N below seed from the card's drivable ACs (behavior / e2e) — a starting point, not
> final. One AC may be several behaviors (split it); the Critic may surface more (add
> them). B-numbering is the Coordinator's, not fixed by AC count. Invariant /
> non-functional ACs are not RED→GREEN cycles — any are listed in their own section.

## B-1 (tracer bullet): AC-1 [behavior]: the file is UTF-8 with a byte-order mark, CRLF row endings and RFC 4180 quoting
- Given:
- When:
- Then:

## B-2: AC-2 [behavior]: commas, double quotes, line breaks and non-English text read back exactly as stored
- Given:
- When:
- Then:

## B-3: AC-4 [behavior]: long text is not truncated
- Given:
- When:
- Then:

## B-4: AC-5 [e2e]: a file exported from the running app opens in Excel or Google Sheets with each value in its column and no formula run
- Given:
- When:
- Then:

## Invariants & non-functional ACs (NOT RED→GREEN cycles)
> Not standalone behaviors to drive. An invariant usually holds as a property of a
> behavior above (state which) or is locked by a guard test recorded off-ledger with
> `lane red --regression`. Non-functional ACs are validated out-of-band (load test, etc.).
- AC-3 [invariant]: a title or description beginning with `=`, `+`, `-`, `@`, tab or carriage return is prefixed with `'` in the file; the stored task is unchanged — coverage:

