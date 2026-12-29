import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import App from "@/App"

const TASK = {
  id: "1",
  title: "Write report",
  description: null,
  status: "todo",
  position: 1,
  created_at: "2026-01-02T03:04:05Z",
  updated_at: "2026-01-02T03:04:05Z",
}

type Reply = () => Promise<Response>

const refuse = (status: number, detail: string): Reply => {
  return () => Promise.resolve(Response.json({ detail }, { status }))
}

/** The network is faked: each test says what the server answers to "METHOD /path". */
let server: Record<string, Reply>

const requestsTo = (method: string, path: string) =>
  vi
    .mocked(fetch)
    .mock.calls.filter(
      ([input, init]) =>
        new URL(String(input)).pathname === path && (init?.method ?? "GET") === method,
    )

beforeEach(() => {
  server = {
    "GET /api/session": refuse(401, "Not logged in"),
    "GET /api/tasks": () => Promise.resolve(Response.json([TASK])),
  }
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const request = `${init?.method ?? "GET"} ${new URL(String(input)).pathname}`
      return server[request]?.() ?? Promise.reject(new Error(`unexpected request: ${request}`))
    }),
  )
  // jsdom has no matchMedia; the toaster asks it for the system theme.
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const logInButton = () => screen.findByRole<HTMLButtonElement>("button", { name: "Log in" })

test("opening without a login shows the login screen and requests no tasks", async () => {
  render(<App />)

  expect(await logInButton()).toBeTruthy()
  expect(screen.getByLabelText("Email")).toBeTruthy()
  expect(screen.getByLabelText<HTMLInputElement>("Password").type).toBe("password")
  expect(screen.queryByText(TASK.title)).toBeNull()
  expect(requestsTo("GET", "/api/tasks")).toHaveLength(0)
})
