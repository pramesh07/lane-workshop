import { expect, test } from '../../fixtures/test'

test('TC-04: Missing field is refused and named', async ({ mockApi, unique }) => {
  const details = {
    name: 'QA Tester',
    email: `qa-tc-04-${unique}@example.com`,
    password: 'qa-pass-0004',
  }

  for (const field of ['name', 'email', 'password'] as const) {
    const { [field]: _omitted, ...rest } = details
    const response = await mockApi.post('/api/users', { data: rest })

    expect(response.status(), `without ${field}`).toBe(422)
    const { detail } = await response.json()
    expect(detail).toHaveLength(1)
    expect(detail[0].loc.at(-1)).toBe(field)
  }
})
