## TSD S-0004.09 — TC-09: Blank name is refused
**Description:** Checks that a name made only of spaces does not count as a name.
**Prerequisites:** None

**Test Steps:**
1. Given no account uses `qa-tc-09@example.com`
2. When I send `POST /api/users` with a name of three spaces
3. And I read the reply's status and body

**Input Data:** name: three spaces; email: `qa-tc-09@example.com`; password: `qa-pass-0009`
**Expected Result:** Status `422` with one `detail` entry whose `loc` ends with `name`.
**Labels:** edge-case,automated
**References:** S-0003.01 AC-3
