---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-28"
approved_sha256: "be20cb9a528b54625ae925bc3dfda87cb6a177b71535510f2f94a095e92b8514"
---
# Design 0003 — User registration API
> The technical design for the document this kind places before it, in behaviour + contract terms — never the library, method
> or pattern. One `## TSD S-0003.nn` section per group of behaviours; each task card names ONE
> of them as its story and the Critic anchors to that section, frozen at `lane start`. The
> `0003` prefix resolves this folder, so the header must match the story id exactly.

## Approach
A new users resource sits beside tasks in the backend and follows the same one-way layering: HTTP handling, then database access, then the table. It adds one endpoint and one table. Nothing in the tasks code, the frontend or the existing table changes.

## TSD S-0003.01 — Register an account
| Aspect | Spec |
|--------|------|
| Interfaces | `POST /api/users` with JSON `name`, `email`, `password`. Success: 201 with exactly `id`, `name`, `email`, `created_at`. Email already registered: 409 with `detail: "Email already registered"`. Invalid input: 422 with a `detail` list in the shape the tasks endpoints use, where each entry's `loc` names the field and no entry repeats submitted values. Existing endpoints, including their 422 replies, are unchanged. |
| Data / State | New `users` table: UUID `id`; `name`, up to 100 characters; `email`, unique, enforced by the database; the password hash; `created_at` with time zone. All are required. Startup creates the table in an existing database because it is new; no manual step is needed and `tasks` is not altered. |
| Behavior | **Success:** one account is stored. Surrounding spaces are removed from name and email, and email is stored and returned in lower case. The password is used exactly as sent, including spaces and letter case.<br>**Password safety:** only a salted, deliberately slow one-way hash is stored, so two accounts with the same password have different stored values. The whole password counts: two passwords differing only in their last character do not match each other's hash, even at 128 characters. The password and its hash appear in no reply, including 409 and 422, and are not logged.<br>**Duplicate:** an email matching an existing account after spaces and case are removed gets 409; the first account is unchanged and no second one is stored. If two requests for the same email arrive together, one gets 201 and the other 409, never a 500.<br>**Validation:** a missing or invalid field gets 422 and stores nothing. Name is 1–100 characters after spaces are removed, and cannot contain a null character, which the database cannot store. Email must have a valid format; it is not checked for existence or contacted. Password is 8–128 characters. Unknown extra fields are ignored, as in the tasks endpoints. |
| Access | Anyone who can reach the API, the same as tasks. Registering grants no access and signs nobody in. |
| Boundaries | The PostgreSQL database. No email service and no network lookups. |
| Tests | unit: hash differs from the password, is salted, and matches only the full original password. integration: 201 reply fields and stored values; 409 for exact, different-case and space-padded emails, and for a uniqueness conflict raised at save time; 422 at each limit (name 0/1/100/101, password 7/8/128/129), for each missing field and for a malformed email, checking that the password is absent from the reply. These run without a live PostgreSQL. smoke: against the running app with its real database, the Intent's "Done when" check, plus two simultaneous registrations of one email. |

## Tasks
- One task proving S-0003.01: the endpoint, table, password hashing and tests, plus the new endpoint in the README's API table. Red-green, about four behaviours: register, protect the password, refuse duplicates, refuse invalid input.
