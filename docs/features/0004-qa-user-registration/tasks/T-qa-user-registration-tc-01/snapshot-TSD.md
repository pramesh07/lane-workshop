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
