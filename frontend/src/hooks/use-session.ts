import { useCallback, useEffect, useState } from "react"

import { api } from "@/lib/api"
import type { User } from "@/types"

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

  return { user, loading }
}
