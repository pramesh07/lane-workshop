import { expect, test } from '../../fixtures/test'

test('TC-02: Same email cannot register twice', async ({ mockApi, unique }) => {
  const email = `qa-tc-02-${unique}@example.com`
  const first = await mockApi.post('/api/users', {
    data: { name: 'First', email, password: 'qa-pass-0002' },
  })
  expect(first.status()).toBe(201)

  const second = await mockApi.post('/api/users', {
    data: { name: 'Second', email, password: 'qa-pass-9002' },
  })

  expect(second.status()).toBe(409)
  expect(await second.json()).toEqual({ detail: 'Email already registered' })
})
