import { ShamsiDate } from './ShamsiDate'
import type { HouseholdPerformance } from '../types'
import { formatTomanWithSuffix } from '../utils/format'

interface PerformanceSummaryCardProps {
  data: HouseholdPerformance
  showName?: boolean
}

export function PerformanceSummaryCard({ data, showName = false }: PerformanceSummaryCardProps) {
  const { user, totalPaid, totalDebt, monthsBehind } = data

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      {showName && (
        <h3 className="font-semibold">{user.firstName} {user.lastName}</h3>
      )}
      <p className={`text-xs text-text-muted ${showName ? 'mt-1' : ''}`}>
        عضو از <ShamsiDate value={user.joinedAt} />
      </p>

      <div className="my-3 h-px bg-border" />

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-xs text-text-muted">جمع پرداختی (محل)</p>
          <p className="mt-1 font-semibold text-primary">{formatTomanWithSuffix(totalPaid)}</p>
        </div>
        <div>
          <p className="text-xs text-text-muted">جمع بدهکاری (محل)</p>
          <p className={`mt-1 font-semibold ${totalDebt > 0 ? 'text-danger' : 'text-primary'}`}>
            {formatTomanWithSuffix(totalDebt)}
          </p>
        </div>
      </div>

      {monthsBehind > 0 && (
        <p className="mt-3 inline-flex rounded-full bg-danger-bg px-3 py-1 text-xs text-red-600">
          {monthsBehind} ماه عقب
        </p>
      )}

      {data.unpaidPeriodsCount > 0 && data.totalDebt > 0 && (
        <p className="mt-1 text-[11px] text-text-muted">
          {data.unpaidPeriodsCount} دوره پرداخت‌نشده
        </p>
      )}

      {totalDebt === 0 && (
        <p className="mt-3 inline-flex rounded-full bg-success-bg px-3 py-1 text-xs text-green-700">
          تسویه
        </p>
      )}
    </div>
  )
}
