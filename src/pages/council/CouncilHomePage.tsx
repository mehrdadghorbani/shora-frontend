import { Link } from 'react-router-dom'
import { AlertTriangle, Users, UsersRound, Wallet, Receipt, MessageCircle, BarChart3 } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { HomeHeader } from '../../components/HomeHeader'
import { FundSummaryCard } from '../../components/FundSummaryCard'
import { SectionTitle } from '../../components/SectionTitle'
import { useAuth } from '../../context/AuthContext'
import { fetchDashboard } from '../../api/data'
import { SkeletonHomeDashboard } from '../../components/skeleton'
import { useFetch } from '../../hooks/useFetch'

const quickTiles = [
  { to: '/council/households', label: 'خانوارها', icon: Users },
  { to: '/council/user-groups', label: 'گروه‌ها', icon: UsersRound },
  { to: '/payments', label: 'واریزی‌ها', icon: Wallet },
  { to: '/council/expenses', label: 'هزینه‌ها', icon: Receipt },
  { to: '/council/announcements', label: 'پیام‌ها', icon: MessageCircle },
  { to: '/council/performance', label: 'خلاصه عملکرد', icon: BarChart3 },
]

export function CouncilHomePage() {
  const { user } = useAuth()
  const { data, loading } = useFetch(fetchDashboard, [])

  if (loading || !data) {
    return (
      <AppShell>
        <SkeletonHomeDashboard council />
      </AppShell>
    )
  }

  const pendingCount = data.pendingPaymentsCount ?? 0

  return (
    <AppShell>
      <HomeHeader
        firstName={user?.firstName ?? 'مدیر'}
        villageName={data.villageName}
        settingsTo="/council/settings"
      />

      <div className="space-y-5 px-4 pt-3">
        {pendingCount > 0 && (
          <Link
            to="/council/pending"
            className="flex items-center justify-between gap-3 rounded-2xl border border-warning-text/20 bg-warning-bg px-4 py-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warning-text/15">
                <AlertTriangle className="h-5 w-5 text-warning-text" />
              </span>
              <div>
                <p className="font-semibold text-warning-text">نیاز به تایید شورا</p>
                <p className="mt-0.5 text-sm text-warning-text/90">
                  {pendingCount} واریزی در صف بررسی
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-warning-text px-3 py-1 text-sm font-bold text-white">
              {pendingCount}
            </span>
          </Link>
        )}

        <section>
          <SectionTitle icon={Wallet} title="وضعیت مالی محل" />
          <FundSummaryCard fund="place" fundLabel="محل" data={data.place} expensesPath="/council/expenses" />
        </section>

        <section>
          <SectionTitle icon={Wallet} title="وضعیت مالی مسجد" />
          <FundSummaryCard fund="mosque" fundLabel="مسجد" data={data.mosque} expensesPath="/council/expenses" />
        </section>

        <section>
          <p className="mb-3 text-[15px] font-medium text-text-muted">دسترسی سریع</p>
          <div className="grid grid-cols-2 gap-3">
            {quickTiles.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex min-h-[72px] flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface p-4 shadow-sm ${
                  quickTiles.length === 6 && label === 'خلاصه عملکرد' ? 'col-span-2' : ''
                }`}
              >
                <Icon className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
