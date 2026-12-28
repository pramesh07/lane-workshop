# QA automation

End-to-end tests for the TODO Board, written with Playwright and TypeScript.

## Setup

```sh
cd qa-automation
npm install
npx playwright install chromium
cp .env.example .env   # then set BASE_URL to the running frontend
```

The frontend, backend and database must already be running (`docker compose up`, or `make run` with a database).

## Run

| Command | What it does |
|---|---|
| `npm test` | All tests, headless |
| `npm run test:smoke` | Only tests tagged `@smoke` |
| `npm run test:headed` | With a visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run report` | Open the last HTML report |
| `npm run typecheck` | Type check the harness |

## Layout

- `config/env.ts` – reads `.env`
- `pages/` – page objects
- `fixtures/` – shared fixtures; import `test` and `expect` from here
- `tests/` – specs (`*.spec.ts`)

Tests that create accounts use the `mockApi` fixture. Playwright starts that API itself, on a new mock database, so [uv](https://docs.astral.sh/uv/) must be installed.

Other tests run against a shared board with real data. Use the `taskTitle` fixture for anything a test creates, so it is removed afterwards.
