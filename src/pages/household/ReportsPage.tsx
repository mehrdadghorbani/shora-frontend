import { Link } from 'react-router-dom'
import { useState } from 'react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FilterChips } from '../../components/FilterChips'
import {
  mosqueSummary,
  myPaymentsStats,
  payments,
  performanceList,
  placeSummary,
} from '../../mock/data'
import { formatTomanWithSuffix } from '../../utils/format'
import { useAuth } from '../../context/AuthContext'

export function ReportsPage() {
  const { role, user } = useAuth()
  const [tab, setTab] = useState(role === 'council' ? 'all' : 'all')

  const myDebt = performanceList.find((p) => p.user.id === user?.id)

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
                <div className="flex justify-between"><span className="text-text-muted">موجودی</span><span>{formatTomanWithSuffix(placeSummary.balance)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">درآمد</span><span>{formatTomanWithSuffix(placeSummary.totalIncome)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">هزینه</span><span>{formatTomanWithSuffix(placeSummary.totalExpense)}</span></div>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <h3 className="mb-3 font-semibold">خلاصه صندوق مسجد</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-text-muted">موجودی</span><span>{formatTomanWithSuffix(mosqueSummary.balance)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">درآمد</span><span>{formatTomanWithSuffix(mosqueSummary.totalIncome)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">هزینه</span><span>{formatTomanWithSuffix(mosqueSummary.totalExpense)}</span></div>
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
                <div className="flex justify-between"><span className="text-text-muted">جمع تایید‌شده</span><span>{formatTomanWithSuffix(myPaymentsStats.approvedSum)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted">در انتظار</span><span>{myPaymentsStats.pendingCount} مورد</span></div>
              </div>
            </div>
            {myDebt && (
              <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
                <h3 className="mb-3 font-semibold">بدهی محل</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-text-muted">جمع بدهکاری</span><span>{formatTomanWithSuffix(myDebt.totalDebt)}</span></div>
                  {myDebt.monthsBehind > 0 && (
                    <p className="text-danger">{myDebt.monthsBehind} ماه عقب</p>
                  )}
                </div>
                <Link to="/my-performance" className="mt-4 block text-center text-sm font-medium text-primary">
                  مشاهده خلاصه عملکرد من
                </Link>
              </div>
            )}
            <div className="space-y-2">
              {payments.filter((p) => p.userId === user?.id).map((p) => (
                <div key={p.id} className="flex justify-between rounded-xl bg-surface p-3 text-sm shadow-sm">
                  <span>{p.date}</span>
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
