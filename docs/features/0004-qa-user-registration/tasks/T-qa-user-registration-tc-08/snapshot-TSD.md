## TSD S-0004.08 — TC-08: Refusals never repeat the password
**Description:** Checks that no refused registration sends the password back.
**Prerequisites:** The case registers `qa-tc-08@example.com` itself.

**Test Steps:**
1. Given I have registered `qa-tc-08@example.com`
2. When I send `POST /api/users` with the password `Zq7!xyz`, which is too short
3. And I send it with the password `Zq7!secret-08` and no name
4. And I send it with the password `Zq7!secret-08` and the registered email

**Input Data:** name: `QA Tester`; new email: `qa-tc-08-new@example.com`; passwords: as in the steps
**Expected Result:** The requests return status `422`, `422` and `409`, and the text `Zq7!` appears in none of the replies.
**Labels:** negative-flow,automated,security
**References:** S-0003.01 AC-4, AC-5
