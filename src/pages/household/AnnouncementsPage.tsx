import { useEffect } from 'react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { AnnouncementCard } from '../../components/AnnouncementCard'
import { fetchAnnouncements, markAnnouncementsRead } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'

export function AnnouncementsPage() {
  const { data, loading } = useFetch(
    () => fetchAnnouncements().then((r) => r.data),
    [],
  )
  const announcements = data ?? []

  useEffect(() => {
    markAnnouncementsRead().catch(() => {})
  }, [])

  return (
    <AppShell>
      <PageHeader title="پیام‌های شورا" backTo="/" />

      <div className="space-y-3 px-4 py-4">
        {loading ? (
          <SkeletonListContent variant="announcement" count={3} withFilter={false} />
        ) : announcements.length > 0 ? (
          announcements.map((item) => <AnnouncementCard key={item.id} item={item} />)
        ) : (
          <p className="py-12 text-center text-text-muted">پیامی از شورا نیست</p>
        )}
      </div>
    </AppShell>
  )
}
