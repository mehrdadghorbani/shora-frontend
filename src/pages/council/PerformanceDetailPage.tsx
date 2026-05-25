import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { SoftButton } from '../../components/SoftButton'
import { PerformanceSummaryCard } from '../../components/PerformanceSummaryCard'
import { DuePeriodCard } from '../../components/DuePeriodCard'
import { FundBadge } from '../../components/FundBadge'
import { StatusBadge } from '../../components/StatusBadge'
import { fetchHouseholds, fetchPayments, fetchUserPeriods } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonPerformanceDetailPage } from '../../components/skeleton'
import { dueTypeLabels } from '../../utils/performance'
import { ShamsiDate } from '../../components/ShamsiDate'
import { formatTomanWithSuffix } from '../../utils/format'
import type { DueType } from '../../types'

const typeOrder: DueType[] = ['monthly', 'annual', 'one_time']

export function PerformanceDetailPage() {
  const { id } = useParams()
  const userId = Number(id)

  const { data: householdsData, loading: householdsLoading } = useFetch(
    () => fetchHouseholds().then((r) => r.data),
    [],
  )
  const households = householdsData ?? []
  const { data: periodsData, loading: periodsLoading } = useFetch(
    () => fetchUserPeriods(userId),
    [userId],
  )

  const paymentParams = useMemo(() => {
    const p = new URLSearchParams()
    p.set('user_id', String(userId))
    p.set('status', 'approved')
    p.set('fund', 'place')
    return p
  }, [userId])

  const { data: paymentsData, loading: paymentsLoading } = useFetch(
    () => fetchPayments(paymentParams).then((r) => r.data),
    [userId],
  )
  const placePayments = paymentsData ?? []

  const user = households.find((h) => h.id === userId)
  const loading = householdsLoading || periodsLoading || paymentsLoading

  if (loading) {
    return (
      <AppShell>
        <SkeletonPerformanceDetailPage />
      </AppShell>
    )
  }

  if (!user || !periodsData) {
    return (
      <AppShell>
        <PageHeader title="جزئیات" backTo="/council/performance" />
        <p className="p-4 text-center text-text-muted">خانوار یافت نشد</p>
      </AppShell>
    )
  }

  const { performance, periods } = periodsData

  const grouped = typeOrder
    .map((type) => ({
      type,
      label: dueTypeLabels[type],
      items: periods.filter((p) => p.type === type),
    }))
    .filter((g) => g.items.length > 0)

  return (
    <AppShell>
      <PageHeader
        title={`${user.firstName} ${user.lastName}`}
        subtitle={
          <>
            عضو از <ShamsiDate value={user.joinedAt} /> · دوره‌های قبل از این تاریخ محاسبه نمی‌شود
          </>
        }
        backTo="/council/performance"
      />

      <div className="space-y-5 px-4 py-4">
        <PerformanceSummaryCard data={performance} />

        {grouped.map(({ type, label, items }) => (
          <section key={type}>
            <h2 className="mb-3 flex items-center gap-2 text-[15px] font-medium text-text-muted">
              {label}
              <FundBadge fund="place" />
            </h2>
            <div className="space-y-3">
              {items.map((period) => (
                <DuePeriodCard key={period.id} period={period} />
              ))}
            </div>
          </section>
        ))}

        {periods.length === 0 && (
          <p className="rounded-xl bg-background p-4 text-center text-sm text-text-muted">
            هنوز دوره‌ای برای این خانوار (بعد از تاریخ عضویت) ثبت نشده
          </p>
        )}

        <section>
          <h2 className="mb-3 text-[15px] font-medium text-text-muted">واریزی‌های تایید‌شده (محل)</h2>
          <div className="space-y-2">
            {placePayments.length > 0 ? (
              placePayments.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm shadow-sm">
                  <div>
                    <p><ShamsiDate value={p.date} /></p>
                    {p.description && <p className="text-xs text-text-muted">{p.description}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-primary">{formatTomanWithSuffix(p.amount)}</span>
                    <StatusBadge status="approved" />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-sm text-text-muted">واریزی تایید‌شده‌ای ثبت نشده</p>
            )}
          </div>
        </section>

        <Link to={`/council/payments/new?userId=${user.id}`}>
          <SoftButton>ثبت واریزی برای این خانوار</SoftButton>
        </Link>
      </div>
    </AppShell>
  )
}
