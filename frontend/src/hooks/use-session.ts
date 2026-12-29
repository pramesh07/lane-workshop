import { useCallback, useEffect, useState } from "react"

import { api } from "@/lib/api"
import type { LoginInput, User } from "@/types"

export function useSession() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const loadSession = useCallback(async () => {
    try {
      setUser(await api.getSession())
    } catch {
      setUser(null)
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
    await api.logOut()
    setUser(null)
  }, [])

  return { user, loading, logIn, logOut }
}
