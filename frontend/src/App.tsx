import { Board } from "@/components/board"
import { LoginScreen } from "@/components/login-screen"
import { Toaster } from "@/components/ui/sonner"
import { useSession } from "@/hooks/use-session"

function App() {
  const { user, loading, logIn } = useSession()

  return (
    <div className="flex h-svh flex-col">
      {loading ? (
        <div className="text-muted-foreground flex flex-1 items-center justify-center text-sm">
          Loading…
        </div>
      ) : user ? (
        <Board user={user} />
      ) : (
        <LoginScreen onLogIn={logIn} />
      )}
      <Toaster />
    </div>
  )
}

export default App
