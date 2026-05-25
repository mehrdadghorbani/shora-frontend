import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import type { HouseholdPerformance, MonthPaymentStatus } from '../types'
import { ShamsiDate } from './ShamsiDate'
import { formatTomanWithSuffix } from '../utils/format'

interface PerformanceListRowProps {
  data: HouseholdPerformance
  monthly?: boolean
}

const monthStatusLabels: Record<MonthPaymentStatus, string> = {
  paid: 'پرداخت شده',
  partial: 'پرداخت ناقص',
  unpaid: 'پرداخت نشده',
  no_period: 'پرداخت نشده',
  not_eligible: 'قبل از شروع فعالیت',
}

const monthStatusClass: Record<MonthPaymentStatus, string> = {
  paid: 'bg-success-bg text-green-700',
  partial: 'bg-warning-bg text-warning-text',
  unpaid: 'bg-danger-bg text-red-600',
  no_period: 'bg-danger-bg text-red-600',
  not_eligible: 'bg-background text-text-muted',
}

export function PerformanceListRow({ data, monthly = false }: PerformanceListRowProps) {
  const { user, totalPaid, totalDebt, monthsBehind, monthStatus, monthAmountDue, monthAmountPaid } = data

  const showMonthly = monthly && monthStatus !== undefined

  return (
    <Link
      to={`/council/performance/${user.id}`}
      className="block rounded-2xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-primary/40"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">
              {user.firstName} {user.lastName}
            </h3>
            {!user.isActive && (
              <span className="rounded-full bg-background px-2 py-0.5 text-[10px] text-text-muted">غیرفعال</span>
            )}
          </div>
          <p className="mt-1 text-xs text-text-muted">
            {user.activityStartAt && user.activityStartAt !== user.joinedAt ? (
              <>محاسبه از <ShamsiDate value={user.activityStartAt} /></>
            ) : (
              <>عضو از <ShamsiDate value={user.joinedAt} /></>
            )}
            {user.groups?.[0] && (
              <span className="mr-1"> · {user.groups[0].name}</span>
            )}
          </p>
        </div>
        <ChevronLeft className="h-5 w-5 shrink-0 text-text-muted" />
      </div>

      {showMonthly ? (
        <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3">
          <div>
            <p className="text-[11px] text-text-muted">مبلغ این ماه</p>
            <p className="mt-0.5 text-sm font-semibold">
              {monthStatus === 'not_eligible' ? '—' : formatTomanWithSuffix(monthAmountDue ?? 0)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-text-muted">پرداخت‌شده</p>
            <p className="mt-0.5 text-sm font-semibold text-primary">
              {monthStatus === 'not_eligible' ? '—' : formatTomanWithSuffix(monthAmountPaid ?? 0)}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3">
          <div>
            <p className="text-[11px] text-text-muted">جمع پرداختی</p>
            <p className="mt-0.5 text-sm font-semibold text-primary">{formatTomanWithSuffix(totalPaid)}</p>
          </div>
          <div>
            <p className="text-[11px] text-text-muted">جمع بدهکاری</p>
            <p className={`mt-0.5 text-sm font-semibold ${totalDebt > 0 ? 'text-danger' : 'text-primary'}`}>
              {formatTomanWithSuffix(totalDebt)}
            </p>
          </div>
        </div>
      )}

      <div className="mt-2 flex flex-wrap gap-1.5">
        {showMonthly && monthStatus ? (
          <span className={`rounded-full px-2 py-0.5 text-[11px] ${monthStatusClass[monthStatus]}`}>
            {monthStatusLabels[monthStatus]}
          </span>
        ) : totalDebt === 0 ? (
          <span className="rounded-full bg-success-bg px-2 py-0.5 text-[11px] text-green-700">تسویه</span>
        ) : (
          <>
            <span className="rounded-full bg-danger-bg px-2 py-0.5 text-[11px] text-red-600">بدهکار</span>
            {monthsBehind > 0 && (
              <span className="rounded-full bg-warning-bg px-2 py-0.5 text-[11px] text-warning-text">
                {monthsBehind} ماه عقب
              </span>
            )}
          </>
        )}
        <span className="rounded-full bg-primary-light px-2 py-0.5 text-[11px] text-primary">صندوق محل</span>
      </div>
    </Link>
  )
}
