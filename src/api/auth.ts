import type { User } from '../types'
import { apiFetch, setToken } from './client'

interface AuthResponse {
  token: string
  user: User
}

export async function loginApi(mobile: string, password: string): Promise<User> {
  const data = await apiFetch<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ mobile, password }),
  })
  setToken(data.token)
  return data.user
}

export async function registerApi(payload: {
  mobile: string
  password: string
  firstName: string
  lastName: string
}): Promise<User> {
  const data = await apiFetch<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      mobile: payload.mobile,
      password: payload.password,
      first_name: payload.firstName,
      last_name: payload.lastName,
    }),
  })
  setToken(data.token)
  return data.user
}

export async function fetchMe(): Promise<User> {
  const res = await apiFetch<User | { data: User }>('/me')
  if (res && typeof res === 'object' && 'data' in res && res.data) {
    return res.data
  }
  return res as User
}

export async function logoutApi(): Promise<void> {
  try {
    await apiFetch('/auth/logout', { method: 'POST' })
  } finally {
    setToken(null)
  }
}
