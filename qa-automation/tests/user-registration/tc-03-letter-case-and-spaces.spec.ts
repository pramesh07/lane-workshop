import { expect, test } from '../../fixtures/test'

test('TC-03: Letter case and spaces do not allow duplicates', async ({ mockApi, unique }) => {
  const email = `qa-tc-03-${unique}@example.com`
  const register = (email: string) =>
    mockApi.post('/api/users', { data: { name: 'QA Tester', email, password: 'qa-pass-0003' } })
  expect((await register(email)).status()).toBe(201)

  for (const variant of [email.toUpperCase(), `  ${email}  `]) {
    const response = await register(variant)
    expect(response.status()).toBe(409)
    expect((await response.json()).detail).toBe('Email already registered')
  }
})
