## TSD S-0004.03 — TC-03: Letter case and spaces do not allow duplicates
**Description:** Checks that an email is recognised as taken in other letter cases and with spaces around it.
**Prerequisites:** The case registers `qa-tc-03@example.com` itself.

**Test Steps:**
1. Given I have registered `qa-tc-03@example.com`
2. When I send `POST /api/users` with the email `QA-TC-03@EXAMPLE.COM`
3. And I send it again with the email `  qa-tc-03@example.com  `

**Input Data:** name: `QA Tester`; password: `qa-pass-0003`; emails: as in the steps
**Expected Result:** Both later requests return status `409` and `detail` `Email already registered`.
**Labels:** edge-case,automated
**References:** S-0003.01 AC-2
