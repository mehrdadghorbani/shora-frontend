import { Link } from 'react-router-dom'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { PerformanceSummaryCard } from '../../components/PerformanceSummaryCard'
import { DuePeriodCard } from '../../components/DuePeriodCard'
import { useAuth } from '../../context/AuthContext'
import { getDuePeriods, getPerformance } from '../../mock/data'
import { dueTypeLabels } from '../../utils/performance'
import type { DueType } from '../../types'

const typeOrder: DueType[] = ['monthly', 'annual', 'one_time']

export function MyPerformancePage() {
  const { user } = useAuth()
  const performance = user ? getPerformance(user.id) : undefined
  const periods = user ? getDuePeriods(user.id) : []

  if (!user || !performance) {
    return (
      <AppShell>
        <PageHeader title="خلاصه عملکرد من" backTo="/reports" />
        <p className="p-4 text-center text-text-muted">اطلاعاتی یافت نشد</p>
      </AppShell>
    )
  }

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
          عضو از {user.joinedAt} — بدهی‌های قبل از این تاریخ برای شما محاسبه نمی‌شود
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
