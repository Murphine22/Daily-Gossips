import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type User = {
  id: string
  name: string
  email: string
}

type AuthContextValue = {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('auth:user')
      if (raw) setUser(JSON.parse(raw))
    } catch {}
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    async login(email, _password) {
      // Fake auth: accept any, store basic profile
      const name = email.split('@')[0]
      const u: User = { id: crypto.randomUUID(), name, email }
      setUser(u)
      localStorage.setItem('auth:user', JSON.stringify(u))
    },
    async signup(name, email, _password) {
      const u: User = { id: crypto.randomUUID(), name, email }
      setUser(u)
      localStorage.setItem('auth:user', JSON.stringify(u))
    },
    logout() {
      setUser(null)
      localStorage.removeItem('auth:user')
    },
  }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
