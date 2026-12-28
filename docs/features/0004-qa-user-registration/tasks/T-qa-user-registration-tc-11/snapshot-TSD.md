## TSD S-0004.11 — TC-11: Tasks still work without an account
**Description:** Checks that adding registration did not put the tasks API behind an account.
**Prerequisites:** The case creates one task, `qa-tc-11-open`, and deletes it at the end.

**Test Steps:**
1. Given I send `POST /api/tasks` with the title `qa-tc-11-open` and no credentials
2. When I send `GET /api/tasks`
3. And I send `POST /api/tasks` with an empty title
4. And I send `DELETE /api/tasks/{id}` for the created task

**Input Data:** title: `qa-tc-11-open`
**Expected Result:** The requests return status `201`, `200`, `422` and `204` in that order, and the list contains `qa-tc-11-open`.
**Labels:** positive-flow,automated
**References:** S-0003.01 AC-6
