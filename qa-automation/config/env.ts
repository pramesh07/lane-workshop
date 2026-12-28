import path from 'node:path'
import dotenv from 'dotenv'

// Variables already set in the shell (e.g. by CI) win over the .env file.
dotenv.config({ path: path.resolve(import.meta.dirname, '../.env'), quiet: true })

function required(name: string): string {
  const value = process.env[name]?.trim()
  if (!value) {
    throw new Error(`${name} is not set. Copy .env.example to .env and set it.`)
  }
  return value
}

export const env = {
  baseUrl: required('BASE_URL'),
  mockApiPort: Number(process.env.MOCK_API_PORT ?? 8100),
}
