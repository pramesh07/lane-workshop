import type { LoginInput, Task, TaskCreateInput, TaskStatus, TaskUpdateInput, User } from "@/types"

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000"

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function send(path: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    ...init,
  })

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.detail ?? `Request failed with status ${res.status}`, res.status)
  }

  return res
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await send(path, init)

  if (res.status === 204) {
    return undefined as T
  }

  return res.json() as Promise<T>
}

export const api = {
  getSession: () => request<User>("/api/session"),

  logIn: (input: LoginInput) =>
    request<User>("/api/session", {
      method: "POST",
      body: JSON.stringify(input),
    }),

  logOut: () => request<void>("/api/session", { method: "DELETE" }),

  listTasks: () => request<Task[]>("/api/tasks"),

  exportTasks: async () => (await send("/api/tasks/export")).blob(),

  createTask: (input: TaskCreateInput) =>
    request<Task>("/api/tasks", {
      method: "POST",
      body: JSON.stringify(input),
    }),

  updateTask: (id: string, input: TaskUpdateInput) =>
    request<Task>(`/api/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(input),
    }),

  moveTask: (id: string, status: TaskStatus, position: number) =>
    request<Task>(`/api/tasks/${id}/move`, {
      method: "PATCH",
      body: JSON.stringify({ status, position }),
    }),

  deleteTask: (id: string) =>
    request<void>(`/api/tasks/${id}`, { method: "DELETE" }),
}
