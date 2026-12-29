import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import App from "@/App"
import type { Task } from "@/types"

const HEADER = "Title,Description,Status,Created (UTC),Updated (UTC)\r\n"

const TASK: Task = {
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

interface SavedFile {
  name: string
  content: Blob
}

let saved: SavedFile[]
let tasks: Task[]
let exportResponse: () => Promise<Response>

/** The network is faked: a logged-in person, the task list, and whatever the test says the export returns. */
function fakeFetch(input: RequestInfo | URL): Promise<Response> {
  const { pathname } = new URL(String(input))
  if (pathname === "/api/session") return Promise.resolve(Response.json(USER))
  if (pathname === "/api/tasks") return Promise.resolve(Response.json(tasks))
  if (pathname === "/api/tasks/export") return exportResponse()
  return Promise.reject(new Error(`unexpected request: ${pathname}`))
}

beforeEach(() => {
  saved = []
  tasks = []
  exportResponse = () => Promise.resolve(new Response(HEADER))

  vi.stubGlobal("fetch", vi.fn(fakeFetch))
  // jsdom has no matchMedia; the toaster asks it for the system theme.
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))

  // The browser's download is faked: record what an <a download> click would save.
  const blobs = new Map<string, Blob>()
  URL.createObjectURL = (blob: Blob) => {
    const url = `blob:fake/${blobs.size}`
    blobs.set(url, blob)
    return url
  }
  URL.revokeObjectURL = () => {}
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
    this: HTMLAnchorElement,
  ) {
    const content = blobs.get(this.href)
    if (content) saved.push({ name: this.download, content })
  })
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

async function openBoard() {
  render(<App />)
  await screen.findByRole("button", { name: /export/i })
  await waitFor(() => expect(screen.queryByText("Loading tasks…")).toBeNull())
}

const exportButton = () => screen.getByRole<HTMLButtonElement>("button", { name: /export/i })

describe("exporting the board", () => {
  test.each([
    { board: "with tasks", boardTasks: [TASK], body: `${HEADER}Write report,,To Do,a,b\r\n` },
    { board: "with no tasks", boardTasks: [], body: HEADER },
  ])("saves todo-board.csv with the server's content, $board", async ({ boardTasks, body }) => {
    tasks = boardTasks
    exportResponse = () => Promise.resolve(new Response(body))
    await openBoard()

    fireEvent.click(exportButton())

    await waitFor(() => expect(saved).toHaveLength(1))
    expect(saved[0].name).toBe("todo-board.csv")
    expect(await saved[0].content.text()).toBe(body)
  })

  test("cannot be pressed again while an export is in progress", async () => {
    let finish: (res: Response) => void = () => {}
    exportResponse = () => new Promise((resolve) => (finish = resolve))
    await openBoard()

    fireEvent.click(exportButton())
    expect(exportButton().disabled).toBe(true)
    fireEvent.click(exportButton())

    finish(new Response(HEADER))
    await waitFor(() => expect(exportButton().disabled).toBe(false))
    expect(saved).toHaveLength(1)
  })

  test.each([
    {
      failure: "the server answers with an error",
      respond: () => Promise.resolve(Response.json({ detail: "Export broke" }, { status: 500 })),
      message: "Export broke",
    },
    {
      failure: "the server cannot be reached",
      respond: () => Promise.reject(new TypeError("Network down")),
      message: "Network down",
    },
  ])("shows an error and saves nothing when $failure", async ({ respond, message }) => {
    tasks = [TASK]
    exportResponse = respond
    await openBoard()

    fireEvent.click(exportButton())

    expect(await screen.findByText(message)).toBeTruthy()
    expect(saved).toHaveLength(0)
    expect(screen.getByText(TASK.title)).toBeTruthy()
    expect(exportButton().disabled).toBe(false)
  })

  test("sends a single GET however often Export is pressed", async () => {
    let finish: (res: Response) => void = () => {}
    exportResponse = () => new Promise((resolve) => (finish = resolve))
    await openBoard()

    fireEvent.click(exportButton())
    fireEvent.click(exportButton())

    const exports = vi
      .mocked(fetch)
      .mock.calls.filter(([input]) => String(input).endsWith("/api/tasks/export"))
    expect(exports).toHaveLength(1)
    expect(exports[0][1]?.method ?? "GET").toBe("GET")

    finish(new Response(HEADER))
    await waitFor(() => expect(saved).toHaveLength(1))
  })
})
