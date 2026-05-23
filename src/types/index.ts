export type Role = 'council' | 'household'
export type Fund = 'place' | 'mosque'
export type PaymentStatus = 'pending' | 'approved' | 'rejected'
export type DueStatus = 'unpaid' | 'partial' | 'paid'
export type DueType = 'monthly' | 'annual' | 'one_time'
export type AnnouncementType = 'event' | 'message' | 'announcement'

export interface User {
  id: number
  role: Role
  mobile: string
  firstName: string
  lastName: string
  address?: string
  notes?: string
  isActive: boolean
  joinedAt?: string
}

export interface FundSummary {
  balance: number
  totalIncome: number
  totalExpense: number
}

export interface Payment {
  id: number
  userId: number
  userName: string
  fund: Fund
  amount: number
  description?: string
  status: PaymentStatus
  date: string
  hasReceipt: boolean
}

export interface Income {
  id: number
  fund: Fund
  title: string
  amount: number
  date: string
  description?: string
  userId?: number
}

export interface Expense {
  id: number
  fund: Fund
  title: string
  amount: number
  date: string
  category?: string
}

export interface Announcement {
  id: number
  type: AnnouncementType
  title: string
  body: string
  eventDate?: string
  isPinned: boolean
  timeAgo: string
}

/** تعریف پرداخت دوره‌ای — فقط صندوق محل، مبلغ ثابت برای همه */
export interface DueDefinition {
  id: number
  type: DueType
  title: string
  amount: number
  dueDate?: string
  isActive: boolean
}

/** دوره بدهی هر خانوار — فقط از joined_at به بعد ساخته می‌شود */
export interface DuePeriod {
  id: number
  userId: number
  definitionId: number
  type: DueType
  periodKey: string
  title: string
  amountDue: number
  amountPaid: number
  dueDate: string
  status: DueStatus
}

export interface HouseholdPerformance {
  user: User
  /** جمع واریزی‌های تایید‌شده صندوق محل (از تاریخ عضویت) */
  totalPaid: number
  /** جمع مانده بدهی دوره‌های محل */
  totalDebt: number
  /** تعداد ماه‌های عوارض پرداخت‌نشده */
  monthsBehind: number
  /** تعداد دوره‌های پرداخت‌نشده (هر نوع) */
  unpaidPeriodsCount: number
}

export interface VillagePerformanceStats {
  householdCount: number
  debtorCount: number
  totalPaid: number
  totalDebt: number
}
