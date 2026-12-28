import { test as base, type APIRequestContext } from '@playwright/test'
import { env } from '../config/env'
import { BoardPage } from '../pages/board-page'

interface Fixtures {
  boardPage: BoardPage
  /** A unique task title; any task left with it is deleted after the test. */
  taskTitle: string
  /** The real API on a mock database; use it for anything that creates accounts. */
  mockApi: APIRequestContext
  /** Lower-case text that no other test or run uses. */
  unique: string
}

export const test = base.extend<Fixtures>({
  boardPage: async ({ page }, use) => {
    await use(new BoardPage(page))
  },

  taskTitle: async ({ boardPage }, use, testInfo) => {
    const title = `qa-${testInfo.workerIndex}-${Date.now()}`
    await use(title)

    // The board is shared, so clean up even when the test failed.
    await boardPage.goto()
    if ((await boardPage.card(title).count()) > 0) {
      await boardPage.deleteTask(title)
    }
  },

  mockApi: async ({ playwright }, use) => {
    const api = await playwright.request.newContext({
      baseURL: `http://localhost:${env.mockApiPort}`,
    })
    await use(api)
    await api.dispose()
  },

  unique: async ({}, use, testInfo) => {
    await use(`${testInfo.workerIndex}-${Date.now()}`)
  },
})

export { expect } from '@playwright/test'
