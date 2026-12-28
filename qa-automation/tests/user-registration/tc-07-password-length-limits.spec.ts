import { expect, test } from '../../fixtures/test'

test('TC-07: Password length limits are enforced', async ({ mockApi, unique }) => {
  const register = (length: number, id: string) =>
    mockApi.post('/api/users', {
      data: {
        name: 'QA Tester',
        email: `qa-tc-07-${id}-${unique}@example.com`,
        password: 'p'.repeat(length),
      },
    })

  for (const [length, id] of [[8, 'b'], [128, 'c']] as const) {
    expect((await register(length, id)).status(), `${length} characters`).toBe(201)
  }

  for (const [length, id] of [[7, 'a'], [129, 'd']] as const) {
    const response = await register(length, id)
    expect(response.status(), `${length} characters`).toBe(422)
    const { detail } = await response.json()
    expect(detail).toHaveLength(1)
    expect(detail[0].loc.at(-1)).toBe('password')
  }
})
