import { expect, test } from '../../fixtures/test'

test('TC-09: Blank name is refused', async ({ mockApi, unique }) => {
  const response = await mockApi.post('/api/users', {
    data: { name: '   ', email: `qa-tc-09-${unique}@example.com`, password: 'qa-pass-0009' },
  })

  expect(response.status()).toBe(422)
  const { detail } = await response.json()
  expect(detail).toHaveLength(1)
  expect(detail[0].loc.at(-1)).toBe('name')
})
