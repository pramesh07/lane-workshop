import { expect, test } from '../../fixtures/test'

test('TC-10: Corrected registration succeeds after a refusal', async ({ mockApi, unique }) => {
  const email = `qa-tc-10-${unique}@example.com`
  const register = (password: string) =>
    mockApi.post('/api/users', { data: { name: 'QA Tester', email, password } })
  expect((await register('short')).status()).toBe(422)

  const corrected = await register('qa-pass-0010')

  expect(corrected.status()).toBe(201)
  expect((await corrected.json()).email).toBe(email)
})
