## TSD S-0004.04 — TC-04: Missing field is refused and named
**Description:** Checks that leaving out any one field is refused with a message naming it.
**Prerequisites:** None

**Test Steps:**
1. Given I send `POST /api/users` without `name`
2. When I send it without `email`
3. And I send it without `password`

**Input Data:** name: `QA Tester`; email: `qa-tc-04@example.com`; password: `qa-pass-0004`; each request leaves out one
**Expected Result:** Each request returns status `422` with one `detail` entry, whose `loc` ends with the left-out field: `name`, then `email`, then `password`.
**Labels:** negative-flow,automated
**References:** S-0003.01 AC-3
