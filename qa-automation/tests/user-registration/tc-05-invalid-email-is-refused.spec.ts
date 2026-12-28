import { expect, test } from '../../fixtures/test'

test('TC-05: Invalid email is refused', async ({ mockApi }) => {
  for (const email of ['qa-tc-05', 'qa-tc-05@', 'qa tc 05@example.com']) {
    const response = await mockApi.post('/api/users', {
      data: { name: 'QA Tester', email, password: 'qa-pass-0005' },
    })

    expect(response.status(), email).toBe(422)
    const { detail } = await response.json()
    expect(detail).toHaveLength(1)
    expect(detail[0].loc.at(-1)).toBe('email')
  }
})
