import { expect, test } from '../../fixtures/test'

test('TC-08: Refusals never repeat the password', async ({ mockApi, unique }) => {
  const name = 'QA Tester'
  const registered = `qa-tc-08-${unique}@example.com`
  const newEmail = `qa-tc-08-new-${unique}@example.com`
  const register = (data: object) => mockApi.post('/api/users', { data })
  const first = await register({ name, email: registered, password: 'qa-pass-0008' })
  expect(first.status()).toBe(201)

  const tooShort = await register({ name, email: newEmail, password: 'Zq7!xyz' })
  const noName = await register({ email: newEmail, password: 'Zq7!secret-08' })
  const duplicate = await register({ name, email: registered, password: 'Zq7!secret-08' })

  expect([tooShort.status(), noName.status(), duplicate.status()]).toEqual([422, 422, 409])
  for (const response of [tooShort, noName, duplicate]) {
    expect(await response.text()).not.toContain('Zq7!')
  }
})
