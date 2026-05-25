import { Link } from 'react-router-dom'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { PerformanceSummaryCard } from '../../components/PerformanceSummaryCard'
import { DuePeriodCard } from '../../components/DuePeriodCard'
import { useAuth } from '../../context/AuthContext'
import { fetchUserPeriods } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonMyPerformancePage } from '../../components/skeleton'
import { ShamsiDate } from '../../components/ShamsiDate'
import { dueTypeLabels } from '../../utils/performance'
import type { DueType } from '../../types'

const typeOrder: DueType[] = ['monthly', 'annual', 'one_time']

export function MyPerformancePage() {
  const { user } = useAuth()
  const { data, loading } = useFetch(
    () => (user ? fetchUserPeriods(user.id) : Promise.reject(new Error('کاربر یافت نشد'))),
    [user?.id],
  )

  if (!user) {
    return (
      <AppShell>
        <PageHeader title="خلاصه عملکرد من" backTo="/reports" />
        <p className="p-4 text-center text-text-muted">اطلاعاتی یافت نشد</p>
      </AppShell>
    )
  }

  if (loading || !data) {
    return (
      <AppShell>
        <SkeletonMyPerformancePage />
      </AppShell>
    )
  }

  const { performance, periods } = data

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
        title="خلاصه عملکرد من"
        subtitle="صندوق محل — فقط از تاریخ عضویت"
        backTo="/reports"
      />

      <div className="space-y-4 px-4 py-4">
        <div className="rounded-xl bg-primary-light px-3 py-2 text-sm text-primary">
          عضو از <ShamsiDate value={user.joinedAt} /> — بدهی‌های قبل از این تاریخ برای شما محاسبه نمی‌شود
        </div>

        <PerformanceSummaryCard data={performance} />

        {grouped.map(({ type, label, items }) => (
          <section key={type}>
            <h2 className="mb-3 text-[15px] font-medium text-text-muted">{label}</h2>
            <div className="space-y-3">
              {items.map((period) => (
                <DuePeriodCard key={period.id} period={period} />
              ))}
            </div>
          </section>
        ))}

        <Link to="/payments/new" className="block rounded-xl border border-primary bg-primary-light py-3 text-center text-sm font-medium text-primary">
          ثبت واریزی جدید
        </Link>
      </div>
    </AppShell>
  )
}
