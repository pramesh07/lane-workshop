import type { Locator, Page } from '@playwright/test'

export class BoardPage {
  readonly page: Page
  readonly heading: Locator
  readonly newTaskButton: Locator

  constructor(page: Page) {
    this.page = page
    this.heading = page.getByRole('heading', { name: 'TODO Board' })
    this.newTaskButton = page.getByRole('button', { name: /^new task/i })
  }

  async goto() {
    await this.page.goto('/')
    // Columns render only after the task list has loaded.
    await this.columnHeading('To Do').waitFor()
  }

  columnHeading(name: string): Locator {
    return this.page.getByRole('heading', { level: 2, name, exact: true })
  }

  column(name: string): Locator {
    // The app gives columns no role or test id, so climb from the heading.
    return this.columnHeading(name).locator('xpath=../../..')
  }

  card(title: string): Locator {
    return this.page.locator('[aria-roledescription="sortable"]').filter({ hasText: title })
  }

  async createTask(title: string, column = 'To Do') {
    await this.page.getByRole('button', { name: `Add task to ${column}` }).click()
    const dialog = this.page.getByRole('dialog')
    await dialog.getByLabel('Title').fill(title)
    await dialog.getByRole('button', { name: 'Create task' }).click()
    await dialog.waitFor({ state: 'hidden' })
  }

  async deleteTask(title: string) {
    await this.card(title).getByRole('button', { name: 'Delete task', exact: true }).click()
    const deleted = this.page.waitForResponse((res) => res.request().method() === 'DELETE')
    await this.page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click()
    await deleted
  }
}
