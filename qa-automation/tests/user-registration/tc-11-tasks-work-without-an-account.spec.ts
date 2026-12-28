import { expect, test } from '../../fixtures/test'

test('TC-11: Tasks still work without an account', async ({ mockApi, unique }) => {
  const title = `qa-tc-11-open-${unique}`

  const created = await mockApi.post('/api/tasks', { data: { title } })
  expect(created.status()).toBe(201)

  const list = await mockApi.get('/api/tasks')
  expect(list.status()).toBe(200)
  expect((await list.json()).map((task: { title: string }) => task.title)).toContain(title)

  const emptyTitle = await mockApi.post('/api/tasks', { data: { title: '' } })
  expect(emptyTitle.status()).toBe(422)

  const deleted = await mockApi.delete(`/api/tasks/${(await created.json()).id}`)
  expect(deleted.status()).toBe(204)
})
