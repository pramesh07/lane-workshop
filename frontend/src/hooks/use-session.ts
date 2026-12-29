import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import { api } from "@/lib/api"
import { errorMessage } from "@/lib/utils"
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
    try {
      await api.logOut()
      setUser(null)
    } catch (err) {
      toast.error(errorMessage(err, "Failed to log out"))
    }
  }, [])

  return { user, loading, logIn, logOut }
}
