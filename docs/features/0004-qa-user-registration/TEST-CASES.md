---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "c6c13755373634dbe46dccbeee9f24a3348138bd19c32678a231169b611863b2"
---
# Test Cases 0004 — User registration API
> Gate 2. One `## TSD S-0004.nn — TC-nn: <Test Case Name>` section per case, each its own
> story id; each becomes one QA task, frozen at `lane start`. Use `###` or plain bold lines inside
> a case, never `##`. How to write and break them down: `.lane/assists/qa-test-cases.md`.
> Execution fields (Actual Result, Status, Executed Date, Screenshot / Evidence) are not written
> here — the case's storyboard and QA report record them.

## TSD S-0004.01 — TC-01: Registering creates an account
**Description:** Checks that valid details create an account and what the reply contains.
**Prerequisites:** None

**Test Steps:**
1. Given no account uses `qa-tc-01@example.com`
2. When I send `POST /api/users` with the Input Data
3. And I read the reply's status and body

**Input Data:** name: `  QA Tester  `; email: ` QA-TC-01@Example.com `; password: `qa-pass-0001`
**Expected Result:** Status `201`. The body has exactly `id`, `name`, `email` and `created_at`; `name` is `QA Tester` and `email` is `qa-tc-01@example.com`.
**Labels:** positive-flow,automated
**References:** S-0003.01 AC-1

## TSD S-0004.02 — TC-02: Same email cannot register twice
**Description:** Checks that a second registration with the same email is refused.
**Prerequisites:** The case registers `qa-tc-02@example.com` itself.

**Test Steps:**
1. Given I have registered `qa-tc-02@example.com` with the name `First`
2. When I send `POST /api/users` again with the same email, the name `Second` and another password

**Input Data:** email: `qa-tc-02@example.com`; first password: `qa-pass-0002`; second password: `qa-pass-9002`
**Expected Result:** Status `409` and body `{"detail":"Email already registered"}`.
**Labels:** negative-flow,automated
**Comments:** That the first account is unchanged cannot be seen through the API, which has no way to read an account.
**References:** S-0003.01 AC-2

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
