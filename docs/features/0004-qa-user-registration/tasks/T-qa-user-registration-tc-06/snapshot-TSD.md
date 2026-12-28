## TSD S-0004.06 — TC-06: Name length limits are enforced
**Description:** Checks the shortest and longest names allowed, and one character past the limit.
**Prerequisites:** None

**Test Steps:**
1. Given I send `POST /api/users` with a 1-character name
2. When I send it with a 100-character name and a new email
3. And I send it with a 101-character name and a new email

**Input Data:** names: `n` repeated 1, 100 and 101 times; emails: `qa-tc-06-a@example.com`, `qa-tc-06-b@example.com`, `qa-tc-06-c@example.com`; password: `qa-pass-0006`
**Expected Result:** The first two return status `201` with the name as sent. The third returns `422` with one `detail` entry whose `loc` ends with `name`.
**Labels:** edge-case,automated
**References:** S-0003.01 AC-3
