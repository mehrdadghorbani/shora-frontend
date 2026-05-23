import { Link } from 'react-router-dom'
import { AlertTriangle, Plus, Wallet, MessageCircle } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { HomeHeader } from '../../components/HomeHeader'
import { FundSummaryCard, StatRowCard } from '../../components/FundSummaryCard'
import { SectionTitle } from '../../components/SectionTitle'
import { SoftButton } from '../../components/SoftButton'
import { AnnouncementCard } from '../../components/AnnouncementCard'
import { useAuth } from '../../context/AuthContext'
import {
  announcements,
  mosqueSummary,
  myPaymentsStats,
  placeSummary,
} from '../../mock/data'

export function HomePage() {
  const { user } = useAuth()

  return (
    <AppShell>
      <HomeHeader firstName={user?.firstName ?? 'کاربر'} />

      <div className="space-y-5 px-4 pt-3">
        <section>
          <SectionTitle icon={Wallet} title="وضعیت مالی محل" />
          <FundSummaryCard fund="place" fundLabel="محل" data={placeSummary} />
        </section>

        <section>
          <SectionTitle icon={Wallet} title="وضعیت مالی مسجد" />
          <FundSummaryCard fund="mosque" fundLabel="مسجد" data={mosqueSummary} />
        </section>

        <section>
          <SectionTitle icon={Wallet} title="واریزی‌های من" />
          <StatRowCard {...myPaymentsStats} />
          {myPaymentsStats.pendingCount > 0 && (
            <Link
              to="/payments?status=pending"
              className="mt-3 flex items-center gap-2 rounded-full bg-warning-bg px-3 py-2 text-sm text-warning-text"
            >
              <AlertTriangle className="h-4 w-4" />
              {myPaymentsStats.pendingCount} واریزی در انتظار بررسی شورا
            </Link>
          )}
        </section>

        <section>
          <Link to="/payments/new">
            <SoftButton>
              <Plus className="h-5 w-5" />
              ثبت واریزی جدید
            </SoftButton>
          </Link>
          <p className="mt-2 text-center text-[13px] text-text-muted">
            مبلغ الزامی است · عکس فیش اختیاری
          </p>
        </section>

        <section>
          <SectionTitle icon={MessageCircle} title="پیام‌های شورا" action={{ label: 'مشاهده همه', to: '/announcements' }} />
          <div className="space-y-3">
            {announcements.slice(0, 2).map((a) => (
              <AnnouncementCard key={a.id} item={a} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
