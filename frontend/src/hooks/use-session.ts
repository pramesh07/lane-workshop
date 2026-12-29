import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import { api, ApiError } from "@/lib/api"
import { errorMessage } from "@/lib/utils"
import type { LoginInput, User } from "@/types"

export function useSession() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadSession = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      setUser(await api.getSession())
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setUser(null)
      else setError(errorMessage(err, "Failed to check who is logged in"))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadSession()
  }, [loadSession])

  const logIn = useCallback(async (input: LoginInput) => {
    setUser(await api.logIn(input))
  }, [])

  const logOut = useCallback(async () => {
    try {
      await api.logOut()
      setUser(null)
    } catch (err) {
      toast.error(errorMessage(err, "Failed to log out"))
    }
  }, [])

  return { user, loading, error, logIn, logOut, reload: loadSession }
}
