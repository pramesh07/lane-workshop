import { randomUUID } from 'node:crypto'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { defineConfig, devices } from '@playwright/test'
import { env } from './config/env'

const isCI = !!process.env.CI

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: env.baseUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  // Accounts cannot be deleted through the API, so account tests get the real API on a
  // new, empty mock database instead of the shared one.
  webServer: {
    command: `uv run --locked uvicorn app.main:app --port ${env.mockApiPort}`,
    cwd: path.resolve(import.meta.dirname, '../backend'),
    env: { DATABASE_URL: `sqlite:///${path.join(tmpdir(), `qa-mock-${randomUUID()}.db`)}` },
    url: `http://localhost:${env.mockApiPort}/api/health`,
    reuseExistingServer: false,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
