import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import type { Fund, FundSummary } from '../types'
import { formatToman, formatTomanWithSuffix } from '../utils/format'

interface FundSummaryCardProps {
  fund: Fund
  fundLabel: string
  data: FundSummary
  incomesPath?: string
  expensesPath?: string
}

function StatLink({
  to,
  label,
  amount,
  bordered,
}: {
  to?: string
  label: string
  amount: string
  bordered?: boolean
}) {
  const content = (
    <>
      {to ? (
        <span className="flex items-center justify-center gap-1 text-xs text-primary">
          {label}
          <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
        </span>
      ) : (
        <p className="text-xs text-text-muted">{label}</p>
      )}
      <p className="mt-1 text-lg font-semibold text-primary">{amount}</p>
    </>
  )

  if (to) {
    return (
      <Link
        to={to}
        className={`block rounded-lg p-1 transition-colors hover:bg-primary-light/60 ${bordered ? 'border-s border-border' : ''}`}
      >
        {content}
      </Link>
    )
  }

  return <div className={bordered ? 'border-s border-border' : ''}>{content}</div>
}

export function FundSummaryCard({
  fund,
  fundLabel,
  data,
  incomesPath = '/incomes',
  expensesPath = '/expenses',
}: FundSummaryCardProps) {
  const incomeLink = `${incomesPath}?fund=${fund}&from=home`
  const expenseLink = `${expensesPath}?fund=${fund}&from=home`

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <p className="text-sm text-text-muted">موجودی کل {fundLabel}</p>
      <p className="mt-1 text-[26px] font-semibold text-primary">
        {formatToman(data.balance)}
        <span className="me-1 text-base font-normal text-text-muted"> تومان</span>
      </p>
      <div className="my-3 h-px bg-border" />
      <div className="grid grid-cols-2 gap-2 text-center">
        <StatLink
          to={incomeLink}
          label={`درآمد و واریزی ${fundLabel}`}
          amount={formatToman(data.totalIncome)}
        />
        <StatLink
          to={expenseLink}
          label={`هزینه کل ${fundLabel}`}
          amount={formatToman(data.totalExpense)}
          bordered
        />
      </div>
    </div>
  )
}

export function StatRowCard({
  approvedSum,
  pendingCount,
  approvedCount,
}: {
  approvedSum: number
  pendingCount: number
  approvedCount: number
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-xs text-text-muted">جمع واریزی</p>
          <p className="mt-1 text-base font-semibold">{formatTomanWithSuffix(approvedSum)}</p>
        </div>
        <div className="border-s border-border">
          <p className="text-xs text-text-muted">در انتظار</p>
          <p className="mt-1 text-xl font-semibold">{pendingCount}</p>
          <p className="text-[11px] text-text-muted">واریزی</p>
        </div>
        <div className="border-s border-border">
          <p className="text-xs text-text-muted">تایید‌شده</p>
          <p className="mt-1 text-xl font-semibold">{approvedCount}</p>
          <p className="text-[11px] text-text-muted">واریزی</p>
        </div>
      </div>
    </div>
  )
}
