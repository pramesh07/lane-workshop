import { expect, test } from '../../fixtures/test'

test('TC-06: Name length limits are enforced', async ({ mockApi, unique }) => {
  const register = (length: number, id: string) =>
    mockApi.post('/api/users', {
      data: {
        name: 'n'.repeat(length),
        email: `qa-tc-06-${id}-${unique}@example.com`,
        password: 'qa-pass-0006',
      },
    })

  for (const [length, id] of [[1, 'a'], [100, 'b']] as const) {
    const response = await register(length, id)
    expect(response.status(), `${length} characters`).toBe(201)
    expect((await response.json()).name).toBe('n'.repeat(length))
  }

  const tooLong = await register(101, 'c')
  expect(tooLong.status()).toBe(422)
  const { detail } = await tooLong.json()
  expect(detail).toHaveLength(1)
  expect(detail[0].loc.at(-1)).toBe('name')
})
