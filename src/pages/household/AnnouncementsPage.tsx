import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { AnnouncementCard } from '../../components/AnnouncementCard'
import { announcements } from '../../mock/data'

export function AnnouncementsPage() {
  return (
    <AppShell>
      <PageHeader title="پیام‌های شورا" backTo="/" />

      <div className="space-y-3 px-4 py-4">
        {announcements.length > 0 ? (
          announcements.map((item) => <AnnouncementCard key={item.id} item={item} />)
        ) : (
          <p className="py-12 text-center text-text-muted">پیامی از شورا نیست</p>
        )}
      </div>
    </AppShell>
  )
}
