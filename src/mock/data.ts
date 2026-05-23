import type {
  Announcement,
  DueDefinition,
  DuePeriod,
  Expense,
  FundSummary,
  HouseholdPerformance,
  Income,
  Payment,
  User,
} from '../types'
import { computeHouseholdPerformance } from '../utils/performance'

export const villageName = 'شورای اسلامی روستای کاهک'

export const currentHousehold: User = {
  id: 1,
  role: 'household',
  mobile: '09123456789',
  firstName: 'علی',
  lastName: 'رضایی',
  isActive: true,
  joinedAt: '1403/08/01',
}

export const placeSummary: FundSummary = {
  balance: 12450000,
  totalIncome: 15000000,
  totalExpense: 2550000,
}

export const mosqueSummary: FundSummary = {
  balance: 3200000,
  totalIncome: 4000000,
  totalExpense: 800000,
}

export const myPaymentsStats = {
  approvedSum: 3000000,
  pendingCount: 1,
  approvedCount: 8,
}

export const settings = {
  villageName: 'کاهک',
  monthlyAmount: 500000,
  monthlyDueDay: 28,
}

/** تعریف پرداخت‌ها — فقط صندوق محل، مبلغ یکسان برای همه خانوارها */
export const dueDefinitions: DueDefinition[] = [
  {
    id: 1,
    type: 'monthly',
    title: 'عوارض ماهانه محل',
    amount: settings.monthlyAmount,
    isActive: true,
  },
  {
    id: 2,
    type: 'annual',
    title: 'پرداخت سالانه ۱۴۰۴',
    amount: 2000000,
    dueDate: '1404/06/31',
    isActive: true,
  },
]

export const announcements: Announcement[] = [
  {
    id: 1,
    type: 'event',
    title: 'برگزاری جلسه شورای اسلامی',
    body: 'جلسه شورای اسلامی روز شنبه ۱ خرداد ساعت ۱۸ در ساختمان دهیاری برگزار می‌شود.',
    isPinned: true,
    timeAgo: '۲ ساعت پیش',
  },
  {
    id: 2,
    type: 'announcement',
    title: 'جمع‌آوری کمک برای مسجد',
    body: 'خانوارهای گرامی، برای تکمیل سقف مسجد جمع‌آوری کمک آغاز شده است.',
    isPinned: false,
    timeAgo: '۱ روز پیش',
  },
]

export const payments: Payment[] = [
  { id: 1, userId: 1, userName: 'علی رضایی', fund: 'place', amount: 500000, status: 'pending', date: '1404/02/03', hasReceipt: true },
  { id: 2, userId: 2, userName: 'احمد احمدی', fund: 'place', amount: 500000, status: 'pending', date: '1404/02/03', hasReceipt: true },
  { id: 3, userId: 3, userName: 'محمد محمدی', fund: 'mosque', amount: 300000, status: 'pending', date: '1404/02/02', hasReceipt: false },
  { id: 4, userId: 1, userName: 'علی رضایی', fund: 'place', amount: 1000000, status: 'approved', date: '1404/01/15', hasReceipt: true },
  { id: 5, userId: 2, userName: 'احمد احمدی', fund: 'place', amount: 1500000, status: 'approved', date: '1404/02/01', hasReceipt: true },
  { id: 6, userId: 2, userName: 'احمد احمدی', fund: 'place', amount: 1000000, status: 'approved', date: '1404/01/10', hasReceipt: true },
  { id: 7, userId: 3, userName: 'محمد محمدی', fund: 'place', amount: 500000, status: 'approved', date: '1404/01/20', hasReceipt: false },
  { id: 8, userId: 4, userName: 'حسین کریمی', fund: 'place', amount: 750000, status: 'approved', date: '1404/01/10', hasReceipt: true },
  { id: 9, userId: 1, userName: 'علی رضایی', fund: 'mosque', amount: 200000, status: 'approved', date: '1403/12/20', hasReceipt: false },
]

export const incomes: Income[] = [
  { id: 1, fund: 'place', title: 'کمک نذورات', amount: 2000000, date: '1404/02/15' },
  { id: 2, fund: 'place', title: 'اجاره سالن', amount: 1500000, date: '1404/02/10', userId: 1 },
  { id: 3, fund: 'mosque', title: 'نذورات جمعه', amount: 800000, date: '1404/02/08' },
  { id: 4, fund: 'place', title: 'کمک مردمی', amount: 500000, date: '1404/01/25', userId: 1 },
]

export const expenses: Expense[] = [
  { id: 1, fund: 'place', title: 'تعمیرات آبرسانی', amount: 1200000, date: '1404/02/10', category: 'زیرساخت' },
  { id: 2, fund: 'place', title: 'خرید لوازم اداری', amount: 350000, date: '1404/02/05', category: 'اداری' },
  { id: 3, fund: 'mosque', title: 'تعمیر بلندگو', amount: 200000, date: '1404/01/28', category: 'مسجد' },
]

export const households: User[] = [
  { id: 1, role: 'household', mobile: '09123456789', firstName: 'علی', lastName: 'رضایی', isActive: true, joinedAt: '1403/08/01' },
  { id: 2, role: 'household', mobile: '09121111111', firstName: 'احمد', lastName: 'احمدی', isActive: true, joinedAt: '1403/10/15', address: 'روستای کاهک' },
  { id: 3, role: 'household', mobile: '09122222222', firstName: 'محمد', lastName: 'محمدی', isActive: true, joinedAt: '1404/01/01' },
  { id: 4, role: 'household', mobile: '09123333333', firstName: 'حسین', lastName: 'کریمی', isActive: false, joinedAt: '1404/02/01' },
]

/**
 * دوره‌های بدهی — فقط صندوق محل.
 * هر خانوار فقط دوره‌های بعد از joined_at دارد (قبل از عضویت = بدون بدهی).
 */
export const allDuePeriods: DuePeriod[] = [
  // علی — عضو از 1403/08/01
  { id: 101, userId: 1, definitionId: 1, type: 'monthly', periodKey: '1404-01', title: 'عوارض ماهانه', amountDue: 500000, amountPaid: 500000, dueDate: '1404/01/28', status: 'paid' },
  { id: 102, userId: 1, definitionId: 1, type: 'monthly', periodKey: '1404-02', title: 'عوارض ماهانه', amountDue: 500000, amountPaid: 0, dueDate: '1404/02/28', status: 'unpaid' },
  { id: 103, userId: 1, definitionId: 2, type: 'annual', periodKey: '1404', title: 'پرداخت سالانه ۱۴۰۴', amountDue: 2000000, amountPaid: 500000, dueDate: '1404/06/31', status: 'partial' },

  // احمد — عضو از 1403/10/15
  { id: 201, userId: 2, definitionId: 1, type: 'monthly', periodKey: '1404-01', title: 'عوارض ماهانه', amountDue: 500000, amountPaid: 500000, dueDate: '1404/01/28', status: 'paid' },
  { id: 202, userId: 2, definitionId: 1, type: 'monthly', periodKey: '1404-02', title: 'عوارض ماهانه', amountDue: 500000, amountPaid: 500000, dueDate: '1404/02/28', status: 'paid' },
  { id: 203, userId: 2, definitionId: 2, type: 'annual', periodKey: '1404', title: 'پرداخت سالانه ۱۴۰۴', amountDue: 2000000, amountPaid: 2000000, dueDate: '1404/06/31', status: 'paid' },

  // محمد — عضو تازه از 1404/01/01 → ماه‌های قبل ندارد
  { id: 301, userId: 3, definitionId: 1, type: 'monthly', periodKey: '1404-01', title: 'عوارض ماهانه', amountDue: 500000, amountPaid: 0, dueDate: '1404/01/28', status: 'unpaid' },
  { id: 302, userId: 3, definitionId: 1, type: 'monthly', periodKey: '1404-02', title: 'عوارض ماهانه', amountDue: 500000, amountPaid: 0, dueDate: '1404/02/28', status: 'unpaid' },
  { id: 303, userId: 3, definitionId: 2, type: 'annual', periodKey: '1404', title: 'پرداخت سالانه ۱۴۰۴', amountDue: 2000000, amountPaid: 0, dueDate: '1404/06/31', status: 'unpaid' },

  // حسین — عضو از 1404/02/01 → فقط از بهمن 1404
  { id: 401, userId: 4, definitionId: 1, type: 'monthly', periodKey: '1404-02', title: 'عوارض ماهانه', amountDue: 500000, amountPaid: 0, dueDate: '1404/02/28', status: 'unpaid' },
  { id: 402, userId: 4, definitionId: 2, type: 'annual', periodKey: '1404', title: 'پرداخت سالانه ۱۴۰۴', amountDue: 2000000, amountPaid: 250000, dueDate: '1404/06/31', status: 'partial' },
]

export const performanceList: HouseholdPerformance[] = households.map((user) =>
  computeHouseholdPerformance(user, allDuePeriods, payments),
)

export function getPerformance(userId: number): HouseholdPerformance | undefined {
  return performanceList.find((p) => p.user.id === userId)
}

export function getDuePeriods(userId: number): DuePeriod[] {
  return allDuePeriods.filter((p) => p.userId === userId)
}

export function getPlacePayments(userId: number): Payment[] {
  return payments.filter((p) => p.userId === userId && p.fund === 'place' && p.status === 'approved')
}

/** @deprecated */
export const duePeriods = getDuePeriods(1)
