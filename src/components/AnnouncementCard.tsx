import type { Announcement } from '../types'
import { MessageCircle } from 'lucide-react'
import { ShamsiDate } from './ShamsiDate'

export function AnnouncementCard({ item }: { item: Announcement }) {
  return (
    <div className="rounded-xl border border-border border-e-[3px] border-e-primary bg-surface p-3 shadow-sm">
      <div className="flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light">
          <MessageCircle className="h-5 w-5 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold">{item.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-text-muted">{item.body}</p>
          {item.type === 'event' && item.eventDate && (
            <p className="mt-2 text-xs text-text-muted">
              تاریخ رویداد: <ShamsiDate value={item.eventDate} />
            </p>
          )}
          <p className="mt-2 text-xs text-text-muted">{item.timeAgo}</p>
        </div>
      </div>
    </div>
  )
}
