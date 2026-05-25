import type { DuePeriod, DueStatus } from '../types'
import { ShamsiDate } from './ShamsiDate'
import { StatusBadge } from './StatusBadge'
import { dueTypeLabels } from '../utils/performance'
import { formatShamsiPeriodKey } from '../utils/jalali'
import { formatTomanWithSuffix } from '../utils/format'

export function DuePeriodCard({ period }: { period: DuePeriod }) {
  const remaining = period.amountDue - period.amountPaid

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold">{period.title}</h3>
            <span className="rounded-full bg-background px-2 py-0.5 text-[11px] text-text-muted">
              {dueTypeLabels[period.type]}
            </span>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            دوره {formatShamsiPeriodKey(period.periodKey)} · سررسید <ShamsiDate value={period.dueDate} />
          </p>
          <div className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted">مبلغ دوره (ثابت)</span>
              <span>{formatTomanWithSuffix(period.amountDue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">پرداخت‌شده</span>
              <span className="text-primary">{formatTomanWithSuffix(period.amountPaid)}</span>
            </div>
            {remaining > 0 && (
              <div className="flex justify-between font-medium">
                <span className="text-text-muted">مانده</span>
                <span className="text-danger">{formatTomanWithSuffix(remaining)}</span>
              </div>
            )}
          </div>
        </div>
        <StatusBadge status={period.status as DueStatus} />
      </div>
    </div>
  )
}
