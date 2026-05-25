import type {
  Announcement,
  DueDefinition,
  DuePeriod,
  Expense,
  FundSummary,
  HouseholdPerformance,
  Income,
  IncomeDetailData,
  Payment,
  User,
  UserGroup,
  PerformanceListResponse,
} from '../types'
import { apiFetch } from './client'

export interface DashboardData {
  villageName: string
  place: FundSummary
  mosque: FundSummary
  myPayments: { approvedSum: number; pendingCount: number; approvedCount: number }
  announcements: Announcement[]
  pendingPaymentsCount?: number
  unreadAnnouncementsCount?: number
}

export interface ReportsData {
  place: FundSummary
  mosque: FundSummary
  myPayments: { approvedSum: number; pendingCount: number; approvedCount: number }
  myPerformance: HouseholdPerformance
  myPaymentsList: Payment[]
}

export interface SettingsData {
  villageName: string
  monthlyAmount: number
  monthlyDueDay: number
  dueDefinitions: DueDefinition[]
}

export interface UserPeriodsData {
  performance: HouseholdPerformance
  periods: DuePeriod[]
}

type List<T> = { data: T[] }

export const fetchDashboard = () => apiFetch<DashboardData>('/dashboard')
export const fetchReports = () => apiFetch<ReportsData>('/reports')
export const fetchPayments = (params: URLSearchParams) =>
  apiFetch<List<Payment>>(`/payments?${params}`)
export const fetchIncomes = (params: URLSearchParams) =>
  apiFetch<List<Income>>(`/incomes?${params}`)

export const fetchCapitaIncomes = (params: URLSearchParams) => {
  const p = new URLSearchParams(params)
  p.set('collections', '1')
  return apiFetch<List<Income>>(`/incomes?${p}`)
}
export const fetchExpenses = (params: URLSearchParams) =>
  apiFetch<List<Expense>>(`/expenses?${params}`)
export const fetchAnnouncements = () => apiFetch<List<Announcement>>('/announcements')

export const markAnnouncementsRead = () =>
  apiFetch<{ ok: boolean }>('/announcements/read', { method: 'POST' })
export const fetchHouseholds = () => apiFetch<List<User>>('/users')
export const fetchPerformance = (params: URLSearchParams) =>
  apiFetch<PerformanceListResponse>(`/performance?${params}`)
export const fetchUserPeriods = (userId: number) =>
  apiFetch<UserPeriodsData>(`/users/${userId}/periods`)
export const fetchSettings = () => apiFetch<SettingsData>('/settings')

export async function createPayment(body: FormData | object) {
  const isForm = body instanceof FormData
  return apiFetch<Payment>('/payments', {
    method: 'POST',
    body: isForm ? body : JSON.stringify(body),
    headers: isForm ? undefined : { 'Content-Type': 'application/json' },
  })
}

export const approvePayment = (id: number) =>
  apiFetch<Payment>(`/payments/${id}/approve`, { method: 'POST' })

export const rejectPayment = (id: number, rejectReason?: string) =>
  apiFetch<Payment>(`/payments/${id}/reject`, {
    method: 'POST',
    body: JSON.stringify({ reject_reason: rejectReason ?? null }),
  })

export const createIncome = (payload: object) =>
  apiFetch<Income>('/incomes', { method: 'POST', body: JSON.stringify(payload) })

export const fetchIncome = (id: number) => apiFetch<IncomeDetailData>(`/incomes/${id}`)

export const createExpense = (payload: object) =>
  apiFetch<Expense>('/expenses', { method: 'POST', body: JSON.stringify(payload) })

export const createAnnouncement = (payload: object) =>
  apiFetch<Announcement>('/announcements', { method: 'POST', body: JSON.stringify(payload) })

export const createHousehold = (payload: object) =>
  apiFetch<User>('/users', { method: 'POST', body: JSON.stringify(payload) })

export const updateHousehold = (id: number, payload: object) =>
  apiFetch<User>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) })

export const updateSettings = (payload: object) =>
  apiFetch<SettingsData>('/settings', { method: 'PUT', body: JSON.stringify(payload) })

export const fetchUserGroups = () => apiFetch<List<UserGroup>>('/user-groups')

export const fetchUserGroup = (id: number) => apiFetch<UserGroup>(`/user-groups/${id}`)

export const createUserGroup = (payload: object) =>
  apiFetch<UserGroup>('/user-groups', { method: 'POST', body: JSON.stringify(payload) })

export const updateUserGroup = (id: number, payload: object) =>
  apiFetch<UserGroup>(`/user-groups/${id}`, { method: 'PUT', body: JSON.stringify(payload) })

export const deleteUserGroup = (id: number) =>
  apiFetch<{ ok: boolean }>(`/user-groups/${id}`, { method: 'DELETE' })

export interface UserGroupMemberInput {
  user_id: number
  activity_started_at: string
}

export const syncUserGroupMembers = (id: number, members: UserGroupMemberInput[]) =>
  apiFetch<UserGroup>(`/user-groups/${id}/members`, {
    method: 'PUT',
    body: JSON.stringify({ members }),
  })
