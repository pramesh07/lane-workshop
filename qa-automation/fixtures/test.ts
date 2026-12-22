import { test as base } from '@playwright/test'
import { BoardPage } from '../pages/board-page'

interface Fixtures {
  boardPage: BoardPage
  /** A unique task title; any task left with it is deleted after the test. */
  taskTitle: string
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
})

export { expect } from '@playwright/test'
