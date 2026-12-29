import { Board } from "@/components/board"
import { LoadError } from "@/components/load-error"
import { LoginScreen } from "@/components/login-screen"
import { Toaster } from "@/components/ui/sonner"
import { useSession } from "@/hooks/use-session"

function App() {
  const { user, loading, error, logIn, logOut, reload } = useSession()

  return (
    <div className="flex h-svh flex-col">
      {loading ? (
        <div className="text-muted-foreground flex flex-1 items-center justify-center text-sm">
          Loading…
        </div>
      ) : error ? (
        <LoadError message={error} onRetry={reload} />
      ) : user ? (
        <Board user={user} onLogOut={logOut} />
      ) : (
        <LoginScreen onLogIn={logIn} />
      )}
      <Toaster />
    </div>
  )
}

export default App
