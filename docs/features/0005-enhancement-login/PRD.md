---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-29"
approved_sha256: "c9dbda76f7f6afd5730aa9f6ae523819b3ab51f7ac72c05ef73fb524752d1ee3"
---
# Mini PRD 0005 — Login and a protected board
> A small, scoped improvement on top of what already ships (LANE §8). Lighter than a full
> product spec: usually one story, no full success-metrics apparatus. Paired with the technical
> document this kind signs next — `lane` names it. If it grows past a couple of stories it has
> outgrown this document: say so when you hand the gate over, and see `lane kinds` for what
> else this repo offers.

**Parent:** 0003 (user registration API), which stores the accounts that people log in with.
**Source:** Request from Pramesh Karmacharya, 2026-12-29. Scope (API, login screen and protected board) and the 24-hour login were chosen the same day.

**Why:** Accounts can be registered but not used: anyone who can reach the board still sees and changes everything. This feature lets a registered person log in and closes the board to everyone else.

**What this changes on purpose:** Feature 0003 kept the board and every `/api/tasks` endpoint open with no account needed. Story S-0005.02 ends that.

---

## Story S-0005.01 — Log in and log out
As a registered person I want to log in with my email and password, and log out again, so that the app knows who I am.

**Acceptance criteria:**
- [ ] AC-1 [behavior] — Logging in through the API with a registered email and its password succeeds, and the caller can then ask who is logged in and receive that person's id, name, email and creation time.
- [ ] AC-2 [behavior] — A wrong password and an email with no account are both refused with the same message, "Incorrect email or password", so the reply does not reveal which emails have accounts.
- [ ] AC-3 [behavior] — Upper and lower case and surrounding spaces in the email are ignored at login, as they are at registration.
- [ ] AC-4 [behavior] — A login stops working 24 hours after it was made, however much it was used in between.
- [ ] AC-5 [behavior] — After logging out, that login no longer works anywhere, including for a copy of it. The person's logins in other browsers are unaffected.
- [ ] AC-6 [invariant] — No reply, including error replies, contains the submitted password or the stored form of it.
- [ ] AC-7 [e2e] — In the web app, a registered person enters their email and password on the login screen, sees the board with their name in the header, is still logged in after reloading the page, and returns to the login screen when they log out. A refused login shows the message from AC-2 on the login screen.

**Success metric:** A person registered through the API can log in and out in the browser without help.

## Story S-0005.02 — Only logged-in people can use the board
As a registered person I want the board closed to anyone who is not logged in so that strangers cannot see or change our tasks.

**Acceptance criteria:**
- [ ] AC-1 [behavior] — Without a valid login, every `/api/tasks` endpoint, including the CSV export, is refused as not logged in, returns no task data and changes nothing.
- [ ] AC-2 [behavior] — With a valid login, every `/api/tasks` endpoint, including the CSV export, works as it does today.
- [ ] AC-3 [invariant] — Registering, logging in and the health check work without a login.
- [ ] AC-4 [invariant] — Existing tasks are kept unchanged, and every logged-in person sees and changes the same one board.
- [ ] AC-5 [e2e] — Opening the web app without a login shows the login screen and no tasks. If a login ends while the board is open, the next action on the board returns the person to the login screen.

**Success metric:** No task can be read or changed without logging in.

---

## Out of scope
- A registration screen. New accounts are still created through the API.
- Limiting who can register. Registration stays open, so anyone who can reach the API can create an account and then use the board.
- Limits on repeated login attempts. This needs revisiting before the app is open to the public.
- Password reset or change, and confirming that an email belongs to the person.
- Roles, permissions, assignees, per-user boards, and recording who changed a task.
- Logging out of all browsers at once, and a "remember me" choice.
