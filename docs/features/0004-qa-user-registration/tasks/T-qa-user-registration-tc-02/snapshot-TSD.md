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
