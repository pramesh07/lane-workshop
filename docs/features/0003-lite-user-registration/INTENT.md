---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "d468e1442d9a3a59403c2fb92676156c9d062bb537daeaa2d5803f3d7399d9be"
---
# Intent 0003 — User registration API
> The SCOPING document: what changes, for whom, and why — settled before any technical shape is
> chosen. Keep it to what a reader has to agree with; the how belongs in the technical document
> this kind signs next. The signed scope is what bounds every task cut from it.
> How many signatures this kind collects, and which document comes next, are its definition's —
> run `lane`, which names them. Too big for this document? Say so when you hand the gate over;
> `lane kinds` lists what else this repo offers.

**Source:** Request from Pramesh Karmacharya, 2026-12-28: "i want to create the registration API". Scope and fields chosen the same day.

## Why
The TODO Board has no accounts: anyone who can reach it sees and changes the same board, and nobody can be told apart. Login, assignees and permissions would all need a stored user first. This feature adds that first piece: a way to create an account through the API.

## What changes
- A caller can register through the API with a name, an email and a password. The account is stored, and the reply contains the new user's id, name, email and creation time.
- The password is never returned by the API and never stored in readable form.
- An email can have only one account. Upper and lower case and surrounding spaces are ignored, so `Ana@Example.com` and `ana@example.com` are the same. A second registration is refused with a message saying the email is already registered, and the first account is unchanged.
- Invalid details are refused with a message naming the field, and no account is created. The rules are:
  - Name: required, 1–100 characters, not only spaces.
  - Email: required, in a valid email format.
  - Password: required, 8–128 characters, with no rule about which kinds of characters it contains.

## What stays the same
- The board and every `/api/tasks` endpoint work as they do now, with no account needed.
- Existing tasks are untouched and are not linked to any user.
- The frontend does not change.

## Out of scope
- Login, logout, tokens and sessions. Registering does not sign anyone in.
- Protecting the board, per-user boards, assignees, roles and permissions.
- Confirming that the email belongs to the person, and password reset.
- Viewing, editing or deleting accounts.
- A registration screen in the frontend.
- Limits on repeated attempts. The "already registered" message also lets a caller find out whether an email has an account. Both need revisiting before the API is open to the public.

## Done when
- [ ] Against a running backend and database, registering a new user succeeds without the password in the reply, the stored password is not readable, and registering the same email again in different letter case is refused.
