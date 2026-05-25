import { Link } from 'react-router-dom'
import { useState } from 'react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FilterChips } from '../../components/FilterChips'
import { fetchReports } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonReportsPage } from '../../components/skeleton'
import { formatTomanWithSuffix } from '../../utils/format'
import { ShamsiDate } from '../../components/ShamsiDate'
import { useAuth } from '../../context/AuthContext'

export function ReportsPage() {
  const { role } = useAuth()
  const [tab, setTab] = useState(role === 'council' ? 'all' : 'all')
  const { data, loading } = useFetch(fetchReports, [])

  if (loading || !data) {
    return (
      <AppShell>
        <SkeletonReportsPage />
      </AppShell>
    )
  }

  const { place, mosque, myPayments, myPerformance, myPaymentsList } = data

  return (
    <AppShell>
      <PageHeader title="گزارش" />

      <div className="space-y-4 px-4 py-4">
        <FilterChips
          options={[
            { value: 'all', label: 'کلی' },
            { value: 'mine', label: 'من' },
          ]}
          value={tab}
          onChange={setTab}
        />

        {tab === 'all' ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <h3 className="mb-3 font-semibold">خلاصه صندوق محل</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-text-muted">موجودی</span><span>{formatTomanWithSuffix(place.balance)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">درآمد</span><span>{formatTomanWithSuffix(place.totalIncome)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">هزینه</span><span>{formatTomanWithSuffix(place.totalExpense)}</span></div>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <h3 className="mb-3 font-semibold">خلاصه صندوق مسجد</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-text-muted">موجودی</span><span>{formatTomanWithSuffix(mosque.balance)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">درآمد</span><span>{formatTomanWithSuffix(mosque.totalIncome)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">هزینه</span><span>{formatTomanWithSuffix(mosque.totalExpense)}</span></div>
              </div>
            </div>
            {role === 'household' && (
              <Link to="/expenses" className="block rounded-xl border border-border bg-surface p-4 text-center text-sm text-primary shadow-sm">
                مشاهده لیست هزینه‌های شورا
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <h3 className="mb-3 font-semibold">واریزی‌های من</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-text-muted">جمع تایید‌شده</span><span>{formatTomanWithSuffix(myPayments.approvedSum)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">در انتظار</span><span>{myPayments.pendingCount} مورد</span></div>
              </div>
            </div>
            {myPerformance && (
              <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
                <h3 className="mb-3 font-semibold">بدهی محل</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-text-muted">جمع بدهکاری</span><span>{formatTomanWithSuffix(myPerformance.totalDebt)}</span></div>
                  {myPerformance.monthsBehind > 0 && (
                    <p className="text-danger">{myPerformance.monthsBehind} ماه عقب</p>
                  )}
                </div>
                <Link to="/my-performance" className="mt-4 block text-center text-sm font-medium text-primary">
                  مشاهده خلاصه عملکرد من
                </Link>
              </div>
            )}
            <div className="space-y-2">
              {myPaymentsList.map((p) => (
                <div key={p.id} className="flex justify-between rounded-xl bg-surface p-3 text-sm shadow-sm">
                  <span><ShamsiDate value={p.date} /></span>
                  <span>{formatTomanWithSuffix(p.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}
