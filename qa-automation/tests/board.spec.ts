import { expect, test } from '../fixtures/test'

test.describe('board', { tag: '@smoke' }, () => {
  test('loads with all four columns', async ({ boardPage }) => {
    await boardPage.goto()

    await expect(boardPage.heading).toBeVisible()
    await expect(boardPage.newTaskButton).toBeEnabled()
    for (const name of ['To Do', 'In Progress', 'In Review', 'Done']) {
      await expect(boardPage.columnHeading(name)).toBeVisible()
    }
  })

  test('creates and deletes a task', async ({ boardPage, taskTitle }) => {
    await boardPage.goto()

    await boardPage.createTask(taskTitle)
    await expect(boardPage.column('To Do').getByText(taskTitle)).toBeVisible()

    await boardPage.deleteTask(taskTitle)
    await expect(boardPage.card(taskTitle)).toHaveCount(0)
  })
})
