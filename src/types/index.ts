export type Role = 'council' | 'household'
export type Fund = 'place' | 'mosque'
export type PaymentStatus = 'pending' | 'approved' | 'rejected'
export type DueStatus = 'unpaid' | 'partial' | 'paid'
export type DueType = 'monthly' | 'annual' | 'one_time'
export type AnnouncementType = 'event' | 'message' | 'announcement'

export interface UserGroupSummary {
  id: number
  name: string
  groupActivityStartedAt?: string
}

export interface UserGroupMember extends User {
  groupActivityStartedAt: string
}

export interface UserGroup {
  id: number
  name: string
  notes?: string
  memberCount?: number
  members?: UserGroupMember[]
}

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
  /** Later of joinedAt and group activity start dates (for place-fund accounting). */
  activityStartAt?: string
  groups?: UserGroupSummary[]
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

export type IncomeSourceType = 'income' | 'payment'

export type IncomeScopeType = 'ancillary' | 'user' | 'all_households' | 'group'

export type IncomeMemberPaymentStatus = 'paid' | 'partial' | 'unpaid'

export interface IncomeCollectionStats {
  paidCount: number
  partialCount: number
  unpaidCount: number
  totalCollected: number
  totalExpected: number
  memberCount?: number
  expectedPerMember?: number
}

export interface Income {
  id: number
  sourceType?: IncomeSourceType
  fund: Fund
  scopeType?: IncomeScopeType
  periodKey?: string
  periodLabel?: string
  title: string
  amount: number
  amountPerMember?: number
  expectedPerMember?: number
  date: string
  description?: string
  userId?: number
  userName?: string
  userGroupId?: number
  userGroupName?: string
  hasCollectionDetail?: boolean
  isGroupCapita?: boolean
  collectionStats?: IncomeCollectionStats
  /** Present when sourceType is payment. */
  paymentStatus?: PaymentStatus
  hasReceipt?: boolean
}

export interface IncomeCollectionMember {
  user: User
  paidAmount: number
  expectedAmount: number
  status: IncomeMemberPaymentStatus
  paymentIds: number[]
}

export interface IncomeCollection {
  expectedPerMember: number | null
  memberCount: number
  totalExpected?: number
  stats: IncomeCollectionStats
  members: IncomeCollectionMember[]
}

export interface IncomeDetailData {
  income: Income
  collection?: IncomeCollection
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

/** Recurring due definition (place fund only; same amount for all households). */
export interface DueDefinition {
  id: number
  type: DueType
  title: string
  amount: number
  dueDate?: string
  isActive: boolean
}

/** One due period for a household (only on/after joined_at). */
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

export type MonthPaymentStatus = 'paid' | 'partial' | 'unpaid' | 'no_period' | 'not_eligible'

export interface HouseholdPerformance {
  user: User
  /** Sum of approved place-fund payments since joined_at. */
  totalPaid: number
  /** Sum of unpaid/partial due period balances (place fund). */
  totalDebt: number
  /** Count of unpaid monthly due periods. */
  monthsBehind: number
  /** Count of unpaid/partial due periods (any type). */
  unpaidPeriodsCount: number
  /** Set when API is queried with a Jalali month (period=YYYY-MM). */
  monthStatus?: MonthPaymentStatus
  monthAmountDue?: number
  monthAmountPaid?: number
}

export interface VillagePerformanceStats {
  householdCount: number
  debtorCount: number
  totalPaid: number
  totalDebt: number
}

export interface MonthlyPerformanceStats {
  householdCount: number
  paidCount: number
  unpaidCount: number
  partialCount: number
  notEligibleCount: number
  monthlyAmount: number
}

export interface PerformanceListResponse {
  mode?: 'monthly' | 'summary'
  period?: string
  stats: VillagePerformanceStats | MonthlyPerformanceStats
  households: HouseholdPerformance[]
}

export function isMonthlyPerformanceStats(
  stats: VillagePerformanceStats | MonthlyPerformanceStats,
): stats is MonthlyPerformanceStats {
  return 'paidCount' in stats
}
