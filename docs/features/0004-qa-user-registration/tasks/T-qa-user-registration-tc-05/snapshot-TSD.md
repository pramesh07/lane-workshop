## TSD S-0004.05 — TC-05: Invalid email is refused
**Description:** Checks that text that is not an email address is refused.
**Prerequisites:** None

**Test Steps:**
1. Given I send `POST /api/users` with the email `qa-tc-05`
2. When I send it with the email `qa-tc-05@`
3. And I send it with the email `qa tc 05@example.com`

**Input Data:** name: `QA Tester`; password: `qa-pass-0005`; emails: as in the steps
**Expected Result:** Each request returns status `422` with one `detail` entry whose `loc` ends with `email`.
**Labels:** negative-flow,automated
**References:** S-0003.01 AC-3
