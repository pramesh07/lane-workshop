## TSD S-0004.07 — TC-07: Password length limits are enforced
**Description:** Checks the shortest and longest passwords allowed, and one character past each limit.
**Prerequisites:** None

**Test Steps:**
1. Given I send `POST /api/users` with a 7-character password
2. When I send it with an 8-character password and a new email
3. And I send it with a 128-character password and a new email
4. And I send it with a 129-character password and a new email

**Input Data:** passwords: `p` repeated 7, 8, 128 and 129 times; emails: `qa-tc-07-a@example.com` to `qa-tc-07-d@example.com`; name: `QA Tester`
**Expected Result:** The 8- and 128-character passwords return status `201`. The 7- and 129-character ones return `422` with one `detail` entry whose `loc` ends with `password`.
**Labels:** edge-case,automated
**References:** S-0003.01 AC-3
