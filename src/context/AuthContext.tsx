import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Role, User } from '../types'
import { currentHousehold } from '../mock/data'

interface AuthContextValue {
  user: User | null
  role: Role | null
  login: (role: Role) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const councilUser: User = {
  id: 99,
  role: 'council',
  mobile: '09120000000',
  firstName: 'مدیر',
  lastName: 'شورا',
  isActive: true,
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = (role: Role) => {
    setUser(role === 'council' ? councilUser : currentHousehold)
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, role: user?.role ?? null, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
