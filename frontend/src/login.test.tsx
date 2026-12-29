import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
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

const USER = {
  id: "u1",
  name: "Asha Rai",
  email: "asha@example.com",
  created_at: "2026-01-01T00:00:00Z",
}

type Reply = () => Promise<Response>

const refuse = (status: number, detail: string): Reply => {
  return () => Promise.resolve(Response.json({ detail }, { status }))
}

const loggedIn: Reply = () => Promise.resolve(Response.json(USER))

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

const header = () => screen.findByRole("banner")

const logInButton = () => screen.findByRole<HTMLButtonElement>("button", { name: "Log in" })

async function logIn(email: string, password: string) {
  const button = await logInButton()
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: email } })
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: password } })
  fireEvent.click(button)
}

test("opening without a login shows the login screen and requests no tasks", async () => {
  render(<App />)

  expect(await logInButton()).toBeTruthy()
  expect(screen.getByLabelText("Email")).toBeTruthy()
  expect(screen.getByLabelText<HTMLInputElement>("Password").type).toBe("password")
  expect(screen.queryByText(TASK.title)).toBeNull()
  expect(requestsTo("GET", "/api/tasks")).toHaveLength(0)
})

test("opening with a valid login goes straight to the board, with the person's name", async () => {
  server["GET /api/session"] = loggedIn
  render(<App />)

  expect(within(await header()).getByText(USER.name)).toBeTruthy()
  expect(await screen.findByText(TASK.title)).toBeTruthy()
  expect(screen.queryByLabelText("Password")).toBeNull()
  // Without this the browser leaves out the login cookie, as the API is on another port.
  expect(requestsTo("GET", "/api/session")[0][1]?.credentials).toBe("include")
})

test("logging in sends the typed details and shows the board with the person's name", async () => {
  server["POST /api/session"] = loggedIn
  render(<App />)

  await logIn("asha@example.com", " correct horse ")

  expect(within(await header()).getByText(USER.name)).toBeTruthy()
  expect(await screen.findByText(TASK.title)).toBeTruthy()
  expect(screen.queryByLabelText("Password")).toBeNull()
  const logins = requestsTo("POST", "/api/session")
  expect(logins).toHaveLength(1)
  expect(JSON.parse(String(logins[0][1]?.body))).toEqual({
    email: "asha@example.com",
    password: " correct horse ",
  })
})

test.each([
  {
    failure: "the details are wrong",
    email: "asha@example.com",
    reply: refuse(401, "Incorrect email or password"),
    message: "Incorrect email or password",
  },
  {
    failure: "the email has an invalid format",
    email: "asha",
    reply: refuse(401, "Incorrect email or password"),
    message: "Incorrect email or password",
  },
  {
    failure: "the server cannot be reached",
    email: "asha@example.com",
    reply: () => Promise.reject(new TypeError("Network down")),
    message: "Network down",
  },
])("shows the message and keeps the typed email when $failure", async ({ email, reply, message }) => {
  server["POST /api/session"] = reply
  render(<App />)

  await logIn(email, "wrong password")

  expect((await screen.findByRole("alert")).textContent).toBe(message)
  expect(screen.getByLabelText<HTMLInputElement>("Email").value).toBe(email)
  expect(screen.queryByRole("banner")).toBeNull()
  expect(requestsTo("GET", "/api/tasks")).toHaveLength(0)
})

test("cannot be pressed again while a login is in progress", async () => {
  let answer: (res: Response) => void = () => {}
  server["POST /api/session"] = () => new Promise((resolve) => (answer = resolve))
  render(<App />)

  await logIn("asha@example.com", "wrong password")
  expect((await logInButton()).disabled).toBe(true)
  fireEvent.click(await logInButton())
  expect(requestsTo("POST", "/api/session")).toHaveLength(1)

  answer(Response.json({ detail: "Incorrect email or password" }, { status: 401 }))
  await screen.findByRole("alert")
  await waitFor(async () => expect((await logInButton()).disabled).toBe(false))
})

test("logging out from the header returns to the login screen", async () => {
  server["GET /api/session"] = loggedIn
  server["DELETE /api/session"] = () => Promise.resolve(new Response(null, { status: 204 }))
  render(<App />)
  await screen.findByText(TASK.title)

  fireEvent.click(within(await header()).getByRole("button", { name: "Log out" }))

  expect(await logInButton()).toBeTruthy()
  expect(screen.queryByText(TASK.title)).toBeNull()
  expect(screen.queryByText(USER.name)).toBeNull()
  expect(requestsTo("DELETE", "/api/session")).toHaveLength(1)
})

test.each([
  {
    failure: "the server answers with an error",
    reply: refuse(500, "Logout broke"),
    message: "Logout broke",
  },
  {
    failure: "the server cannot be reached",
    reply: () => Promise.reject(new TypeError("Connection lost")),
    message: "Connection lost",
  },
])("shows an error and keeps the board open when logging out fails: $failure", async (failed) => {
  server["GET /api/session"] = loggedIn
  server["DELETE /api/session"] = failed.reply
  render(<App />)
  await screen.findByText(TASK.title)

  fireEvent.click(screen.getByRole("button", { name: "Log out" }))

  expect(await screen.findByText(failed.message)).toBeTruthy()
  expect(screen.getByText(TASK.title)).toBeTruthy()
  expect(within(await header()).getByText(USER.name)).toBeTruthy()
  expect(screen.queryByLabelText("Password")).toBeNull()
})

test.each([
  {
    failure: "the server cannot be reached",
    reply: () => Promise.reject(new TypeError("No connection")),
    message: "No connection",
  },
  {
    failure: "the server answers with an error",
    reply: refuse(500, "Session broke"),
    message: "Session broke",
  },
])("opening shows an error with Retry, which asks again, when $failure", async (failed) => {
  server["GET /api/session"] = failed.reply
  render(<App />)

  const retry = await screen.findByRole("button", { name: "Retry" })
  expect(screen.getByText(failed.message)).toBeTruthy()
  expect(screen.queryByLabelText("Password")).toBeNull()
  expect(requestsTo("GET", "/api/tasks")).toHaveLength(0)

  server["GET /api/session"] = loggedIn
  fireEvent.click(retry)

  expect(await screen.findByText(TASK.title)).toBeTruthy()
  expect(screen.queryByText(failed.message)).toBeNull()
})

test("Retry shows the login screen when the server then says nobody is logged in", async () => {
  server["GET /api/session"] = () => Promise.reject(new TypeError("No connection"))
  render(<App />)
  const retry = await screen.findByRole("button", { name: "Retry" })

  server["GET /api/session"] = refuse(401, "Not logged in")
  fireEvent.click(retry)

  expect(await logInButton()).toBeTruthy()
  expect(screen.queryByText("No connection")).toBeNull()
})

test("the name and Log out stay available when the tasks cannot be loaded", async () => {
  server["GET /api/session"] = loggedIn
  server["GET /api/tasks"] = refuse(500, "Tasks broke")
  server["DELETE /api/session"] = () => Promise.resolve(new Response(null, { status: 204 }))
  render(<App />)

  expect(await screen.findByText("Tasks broke")).toBeTruthy()
  expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy()
  const board = within(await header())
  expect(board.getByText(USER.name)).toBeTruthy()
  expect(board.queryByText("0 tasks")).toBeNull()
  expect(board.getAllByRole("button").map((button) => button.textContent?.trim())).toEqual([
    "Log out",
  ])

  fireEvent.click(board.getByRole("button", { name: "Log out" }))
  expect(await logInButton()).toBeTruthy()
})
