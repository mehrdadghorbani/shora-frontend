import { Link } from 'react-router-dom'
import { AlertTriangle, Users, Wallet, Receipt, MessageCircle, BarChart3 } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { HomeHeader } from '../../components/HomeHeader'
import { FundSummaryCard } from '../../components/FundSummaryCard'
import { SectionTitle } from '../../components/SectionTitle'
import { useAuth } from '../../context/AuthContext'
import { mosqueSummary, payments, placeSummary } from '../../mock/data'

const quickTiles = [
  { to: '/council/households', label: 'خانوارها', icon: Users },
  { to: '/council/pending', label: 'واریزی‌ها', icon: Wallet },
  { to: '/council/expenses', label: 'هزینه‌ها', icon: Receipt },
  { to: '/council/announcements', label: 'پیام‌ها', icon: MessageCircle },
  { to: '/council/performance', label: 'خلاصه عملکرد', icon: BarChart3 },
]

export function CouncilHomePage() {
  const { user } = useAuth()
  const pendingCount = payments.filter((p) => p.status === 'pending').length

  return (
    <AppShell>
      <HomeHeader firstName={user?.firstName ?? 'مدیر'} />

      <div className="space-y-5 px-4 pt-3">
        {pendingCount > 0 && (
          <Link
            to="/council/pending"
            className="flex items-center gap-2 rounded-xl bg-warning-bg px-4 py-3 text-sm text-warning-text"
          >
            <AlertTriangle className="h-5 w-5" />
            {pendingCount} واریزی در انتظار تایید
          </Link>
        )}

        <section>
          <SectionTitle icon={Wallet} title="وضعیت مالی محل" />
          <FundSummaryCard fund="place" fundLabel="محل" data={placeSummary} expensesPath="/council/expenses" />
        </section>

        <section>
          <SectionTitle icon={Wallet} title="وضعیت مالی مسجد" />
          <FundSummaryCard fund="mosque" fundLabel="مسجد" data={mosqueSummary} expensesPath="/council/expenses" />
        </section>

        <section>
          <p className="mb-3 text-[15px] font-medium text-text-muted">دسترسی سریع</p>
          <div className="grid grid-cols-2 gap-3">
            {quickTiles.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex min-h-[72px] flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface p-4 shadow-sm ${
                  quickTiles.length === 5 && label === 'خلاصه عملکرد' ? 'col-span-2' : ''
                }`}
              >
                <Icon className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle icon={MessageCircle} title="پیام‌ها" action={{ label: 'مدیریت', to: '/council/announcements' }} />
          <Link to="/council/settings" className="block rounded-xl border border-border bg-surface p-4 text-sm text-primary shadow-sm">
            تنظیمات شورا
          </Link>
        </section>
      </div>
    </AppShell>
  )
}
