import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import type { Role, User } from '../types'
import { fetchMe, loginApi, logoutApi, registerApi } from '../api/auth'
import { getToken } from '../api/client'
import { ApiError } from '../api/client'

interface AuthContextValue {
  user: User | null
  role: Role | null
  loading: boolean
  login: (mobile: string, password: string) => Promise<User>
  register: (payload: {
    mobile: string
    password: string
    firstName: string
    lastName: string
  }) => Promise<User>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      setLoading(false)
      return
    }

    fetchMe()
      .then(setUser)
      .catch(() => {
        logoutApi()
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (mobile: string, password: string) => {
    const loggedIn = await loginApi(mobile, password)
    setUser(loggedIn)
    return loggedIn
  }, [])

  const register = useCallback(
    async (payload: {
      mobile: string
      password: string
      firstName: string
      lastName: string
    }) => {
      const registered = await registerApi(payload)
      setUser(registered)
      return registered
    },
    [],
  )

  const logout = useCallback(async () => {
    await logoutApi()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? null,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export { ApiError }
