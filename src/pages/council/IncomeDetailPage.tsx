import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FundBadge } from '../../components/FundBadge'
import { SoftButton } from '../../components/SoftButton'
import { useAuth } from '../../context/AuthContext'
import { fetchIncome } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'
import { formatTomanWithSuffix } from '../../utils/format'
import { incomeMemberStatusLabels } from '../../utils/incomeScope'
import type { Fund, IncomeMemberPaymentStatus } from '../../types'

const statusClass: Record<IncomeMemberPaymentStatus, string> = {
  paid: 'bg-success-bg text-green-700',
  partial: 'bg-warning-bg text-warning-text',
  unpaid: 'bg-danger-bg text-red-600',
}

type MemberFilter = 'all' | 'paid' | 'unpaid'

export function IncomeDetailPage() {
  const { id } = useParams()
  const { user, role } = useAuth()
  const incomeId = Number(id)
  const isCouncil = role === 'council'
  const [filter, setFilter] = useState<MemberFilter>('all')

  const { data, loading } = useFetch(() => fetchIncome(incomeId), [id])

  const filteredMembers = useMemo(() => {
    if (!data?.collection) return []
    let members = data.collection.members
    if (!isCouncil && user?.id) {
      members = members.filter((m) => m.user.id !== user.id)
    }
    if (filter === 'paid') return members.filter((m) => m.status === 'paid')
    if (filter === 'unpaid') return members.filter((m) => m.status !== 'paid')
    return members
  }, [data, filter, isCouncil, user?.id])

  if (loading || !data) {
    return (
      <AppShell>
        <PageHeader title="جزئیات سرانه" backTo="/incomes?view=capita" />
        <SkeletonListContent variant="household" count={4} withFilter={false} />
      </AppShell>
    )
  }

  const { income, collection } = data
  const stats = collection?.stats ?? income.collectionStats
  const collected = stats?.totalCollected ?? 0
  const expected = stats?.totalExpected ?? income.amount
  const progress = expected > 0 ? Math.min(100, Math.round((collected / expected) * 100)) : 0
  const myRow = collection?.members.find((m) => m.user.id === user?.id)
  const backTo = '/incomes?view=capita'

  return (
    <AppShell>
      <PageHeader title={income.title} backTo={backTo} />

      <div className="space-y-4 px-4 py-2">
        {!isCouncil && myRow && (
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
            <p className="text-sm font-medium text-text-muted">وضعیت من</p>
            <p className="mt-2 text-lg font-semibold">
              سرانه: {formatTomanWithSuffix(myRow.expectedAmount)}
            </p>
            <p className="mt-1 text-sm">
              واریز شده: {formatTomanWithSuffix(myRow.paidAmount)}
            </p>
            <span
              className={`mt-3 inline-block rounded-full px-3 py-1 text-xs ${statusClass[myRow.status]}`}
            >
              {incomeMemberStatusLabels[myRow.status]}
            </span>
            {myRow.status !== 'paid' && (
              <Link
                to={`/payments/new?incomeId=${income.id}&fund=${income.fund}`}
                className="mt-4 block"
              >
                <SoftButton>
                  <Plus className="h-5 w-5" />
                  ثبت واریزی سرانه
                </SoftButton>
              </Link>
            )}
          </div>
        )}

        {isCouncil && (
        <div className="rounded-2xl border border-primary/30 bg-primary-light p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm text-text-muted">جمع واریزی</p>
              <p className="text-2xl font-bold text-primary">{formatTomanWithSuffix(collected)}</p>
            </div>
            <FundBadge fund={income.fund as Fund} />
          </div>
          <p className="mt-2 text-sm text-text-muted">
            از {formatTomanWithSuffix(expected)} هدف
            {income.userGroupName && ` · گروه ${income.userGroupName}`}
            {income.periodLabel && ` · ${income.periodLabel}`}
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          {collection && (
            <div className="mt-3 flex flex-wrap gap-3 text-xs">
              <span className="text-green-700">پرداخت کرده: {stats?.paidCount ?? 0}</span>
              <span className="text-red-600">نکرده: {stats?.unpaidCount ?? 0}</span>
              {(stats?.partialCount ?? 0) > 0 && (
                <span className="text-warning-text">ناقص: {stats?.partialCount}</span>
              )}
              <span className="text-text-muted">
                سرانه: {formatTomanWithSuffix(collection.expectedPerMember ?? income.amountPerMember ?? 0)}
              </span>
            </div>
          )}
        </div>
        )}

        {collection ? (
          <>
            {isCouncil && (
            <div className="flex gap-2">
              {(
                [
                  ['all', 'همه'],
                  ['paid', 'پرداخت کرده'],
                  ['unpaid', 'پرداخت نکرده'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                    filter === key
                      ? 'bg-primary text-white'
                      : 'border border-border bg-surface text-text-muted'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            )}

            {!isCouncil && (
              <p className="text-sm text-text-muted">وضعیت سایر اعضای گروه</p>
            )}

            <div className="space-y-2">
              {filteredMembers.map((row) => (
                <div
                  key={row.user.id}
                  className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium">
                        {row.user.firstName} {row.user.lastName}
                      </p>
                      <p className="mt-1 text-xs text-text-muted" dir="ltr">
                        {row.user.mobile}
                      </p>
                      <p className="mt-2 text-sm">
                        واریز: {formatTomanWithSuffix(row.paidAmount)}
                        {row.expectedAmount > 0 && (
                          <span className="text-text-muted">
                            {' '}
                            / {formatTomanWithSuffix(row.expectedAmount)}
                          </span>
                        )}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] ${statusClass[row.status]}`}
                    >
                      {incomeMemberStatusLabels[row.status]}
                    </span>
                  </div>
                  {isCouncil && row.status !== 'paid' && (
                    <Link
                      to={`/council/payments/new?userId=${row.user.id}&incomeId=${income.id}&fund=${income.fund}`}
                      className="mt-3 flex min-h-10 items-center justify-center gap-1 rounded-xl bg-primary-light text-sm font-medium text-primary"
                    >
                      <Plus className="h-4 w-4" />
                      ثبت واریزی
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {filteredMembers.length === 0 && (
              <p className="py-6 text-center text-sm text-text-muted">موردی در این فیلتر نیست.</p>
            )}
          </>
        ) : (
          <p className="py-6 text-center text-sm text-text-muted">این درآمد پیگیری سرانه گروه ندارد.</p>
        )}

        {income.description && (
          <p className="text-sm text-text-muted">{income.description}</p>
        )}
      </div>
    </AppShell>
  )
}
