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
- Given: a stored task whose title has a comma and whose description has double quotes
- When: the export endpoint is called
- Then: the bytes start with the UTF-8 byte-order mark, every row ends in CRLF, and both values are quoted with inner quotes doubled

## B-2: AC-3 [invariant]: a title or description beginning with `=`, `+`, `-`, `@`, tab or carriage return is prefixed with `'` in the file; the stored task is unchanged
- Given: stored tasks whose title or description begins with each of those characters, and one ordinary task
- When: the export endpoint is called
- Then: each such value reads back with a leading `'`, other values are unchanged, and the task objects are not modified

## Guards and smoke check (NOT RED→GREEN cycles)
- AC-2: commas, double quotes, line breaks and non-English text read back exactly as stored (`lane red --regression`)
- AC-4: long text is not truncated (`lane red --regression`)
- AC-5 [e2e]: a file exported from the running app opens in Excel or Google Sheets; result recorded in verification
