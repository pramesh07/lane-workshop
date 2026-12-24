---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-24"
# planned_behaviors — machine-read count of RED→GREEN cycles (B-N). Leave empty to let
# lane infer from B-N labels below; SET it when an AC becomes a regression guard so
# `lane next` knows the remaining count (frontmatter edits need no re-approval).
planned_behaviors: "3"
approved_sha256: "590f57d7a425784bf5985e9f9847f12238082a7629f1c739646005b759d565e1"
---
## Exec Plan — Task T-csv-export-0rdm6z
> Authored during planning, before any code. ★GATE where this kind signs the plan — run `lane` and read the step: at `approve-plan` a DEV/SA approves via `lane approve` BEFORE any code (lane writes the stamp). When `lane` says there is no plan gate on this kind, this document is drafted and never signed, and the approved spec is what bounds it. Resolve all ambiguities first either way.

**Will build:** (mapped to each AC)
- AC-1: an Export button in the board header, next to "New tasks". It saves the server's response body, unchanged, as `todo-board.csv`, including for an empty board.
- AC-2: the button is disabled from the press until the request settles, and enabled again after success or failure.
- AC-3: a failed request (error status or network error) shows an error toast, saves nothing and leaves the tasks as they are.
- AC-4: the same flow checked by hand in the running app against the real backend.
**Approach:** high-level only — NOT implementation prescription
- `lib/api.ts`: an `exportTasks` entry on the `api` object returning the file as a Blob (the existing `request` helper parses JSON, so it cannot be reused as is; its error handling is shared, not duplicated).
- The export call and its in-progress state live in `useTasks`, which already owns the error toasts (Constitution 7). Saving the Blob is a small helper in `lib/` using an object URL and an `<a download>`.
- `components/board.tsx`: the button uses the `Button` primitive with a lucide `Download` icon.
- The file name is fixed on the client, so no CORS change to expose `Content-Disposition` is needed. No new dependency.
**Boundaries & mocks:** (from the approved spec's Boundaries section) what's FAKED (network/external services, clock, randomness, filesystem) vs REAL. Each fake = an injected port. Boundaries non-empty ⇒ name the smoke AC that hits the real one in a realistic environment.
- FAKED in tests: the network (`fetch`), and the browser's file download (object URL creation and the anchor click), which jsdom does not perform.
- REAL in tests: the board, its hook, the API client, the button and the toaster.
- Smoke: AC-4 hits the real backend, database and browser download.
**Behaviors (TDD order):** B-1 first (tracer bullet), then B-2, B-3 … ; include the `e2e` behavior
- B-1 (AC-1): pressing Export saves `todo-board.csv` with the server's content, empty board included.
- B-2 (AC-2): the button cannot be pressed again while an export is in progress.
- B-3 (AC-3): a failed export shows an error toast, saves no file and leaves the board unchanged.
- B-4 (AC-4, e2e): manual smoke run in the running app; not a RED→GREEN cycle (card `Tests:` lists AC-1 to AC-3).
**PR will contain:**
- Changes to `frontend/src/lib/api.ts`, `frontend/src/hooks/use-tasks.ts`, `frontend/src/components/board.tsx`, a small download helper, and the component tests.
**Open questions / ambiguities:** (MUST be resolved before execution)
- None. The export endpoint is already on `main`; the spreadsheet-safety checks (story S-0001.02, task `T-csv-export-k0iq8i`) are outside this card.
**Path:** L (lean, default)
**Escalation signals hit (≥2 → R):** ambiguities≥3 · blast-radius≥3 · security · amendments≥2 · prior-fail · self-flag
**If overriding R→L:** risk acknowledged here + SA co-signs Verification.
- [ ] Refactor pass done (on green; tests unchanged) — before PR
