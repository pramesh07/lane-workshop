## TSD S-0004.10 — TC-10: Corrected registration succeeds after a refusal
**Description:** Checks that a refused registration stores nothing, so the same email can still be used.
**Prerequisites:** None

**Test Steps:**
1. Given I send `POST /api/users` with the password `short`
2. And it is refused with status `422`
3. When I send it again with the same email and the password `qa-pass-0010`

**Input Data:** name: `QA Tester`; email: `qa-tc-10@example.com`; passwords: as in the steps
**Expected Result:** The second request returns status `201` with the email `qa-tc-10@example.com`.
**Labels:** positive-flow,automated
**References:** S-0003.01 AC-3
