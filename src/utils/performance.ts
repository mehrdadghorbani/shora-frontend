import type { DuePeriod, HouseholdPerformance, Payment, User, VillagePerformanceStats } from '../types'

/** جمع واریزی‌های تایید‌شده صندوق محل */
export function computeTotalPaid(userId: number, payments: Payment[]): number {
  return payments
    .filter((p) => p.userId === userId && p.fund === 'place' && p.status === 'approved')
    .reduce((sum, p) => sum + p.amount, 0)
}

/** جمع بدهکاری = مانده دوره‌های unpaid/partial */
export function computeTotalDebt(periods: DuePeriod[]): number {
  return periods
    .filter((p) => p.status !== 'paid')
    .reduce((sum, p) => sum + (p.amountDue - p.amountPaid), 0)
}

/** تعداد ماه‌های عوارض پرداخت‌نشده متوالی (ساده: همه unpaid ماهانه) */
export function computeMonthsBehind(periods: DuePeriod[]): number {
  return periods.filter((p) => p.type === 'monthly' && p.status === 'unpaid').length
}

export function computeUnpaidPeriodsCount(periods: DuePeriod[]): number {
  return periods.filter((p) => p.status !== 'paid').length
}

export function computeHouseholdPerformance(
  user: User,
  periods: DuePeriod[],
  payments: Payment[],
): HouseholdPerformance {
  const userPeriods = periods.filter((p) => p.userId === user.id)

  return {
    user,
    totalPaid: computeTotalPaid(user.id, payments),
    totalDebt: computeTotalDebt(userPeriods),
    monthsBehind: computeMonthsBehind(userPeriods),
    unpaidPeriodsCount: computeUnpaidPeriodsCount(userPeriods),
  }
}

export function computeVillageStats(list: HouseholdPerformance[]): VillagePerformanceStats {
  return {
    householdCount: list.length,
    debtorCount: list.filter((p) => p.totalDebt > 0).length,
    totalPaid: list.reduce((s, p) => s + p.totalPaid, 0),
    totalDebt: list.reduce((s, p) => s + p.totalDebt, 0),
  }
}

export const dueTypeLabels: Record<string, string> = {
  monthly: 'ماهانه',
  annual: 'سالانه',
  one_time: 'یک‌بار',
}
