import { expect, test } from '../../fixtures/test'

test('TC-01: Registering creates an account', async ({ mockApi, unique }) => {
  const response = await mockApi.post('/api/users', {
    data: {
      name: '  QA Tester  ',
      email: ` QA-TC-01-${unique}@Example.com `,
      password: 'qa-pass-0001',
    },
  })

  expect(response.status()).toBe(201)
  const body = await response.json()
  expect(Object.keys(body).sort()).toEqual(['created_at', 'email', 'id', 'name'])
  expect(body.name).toBe('QA Tester')
  expect(body.email).toBe(`qa-tc-01-${unique}@example.com`)
})
