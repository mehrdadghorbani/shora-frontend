import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Save } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { AnnouncementCard } from '../../components/AnnouncementCard'
import { SoftButton } from '../../components/SoftButton'
import { FormField } from '../../components/FormField'
import { inputClass } from '../../components/formFieldStyles'
import { FilterChips } from '../../components/FilterChips'
import { createAnnouncement, fetchAnnouncements } from '../../api/data'
import { toApiDateString } from '../../utils/jalali'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'

export function CouncilAnnouncementsPage() {
  const { data, loading } = useFetch(
    () => fetchAnnouncements().then((r) => r.data),
    [],
  )
  const announcements = data ?? []

  return (
    <AppShell>
      <PageHeader title="مدیریت پیام‌ها" backTo="/council" />

      <div className="space-y-4 px-4 py-4">
        <Link to="/council/announcements/new">
          <SoftButton>
            <Plus className="h-5 w-5" />
            پیام جدید
          </SoftButton>
        </Link>

        {loading ? (
          <SkeletonListContent variant="announcement" count={3} withFilter={false} />
        ) : (
          <div className="space-y-3">
            {announcements.map((item) => (
              <AnnouncementCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}

export function AnnouncementCreatePage() {
  const navigate = useNavigate()
  const [type, setType] = useState('announcement')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [isPinned, setIsPinned] = useState(false)
  const [saving, setSaving] = useState(false)

  const submit = async () => {
    setSaving(true)
    try {
      await createAnnouncement({
        type,
        title: title.trim(),
        body: body.trim(),
        event_date: type === 'event' && eventDate.trim() ? toApiDateString(eventDate) : null,
        is_pinned: isPinned,
      })
      navigate('/council/announcements')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppShell>
      <PageHeader title="ثبت پیام جدید" backTo="/council/announcements" />

      <div className="space-y-5 px-4 py-6">
        <FormField label="نوع پیام" required>
          <FilterChips
            options={[
              { value: 'announcement', label: 'اطلاعیه' },
              { value: 'event', label: 'رویداد' },
              { value: 'message', label: 'پیام' },
            ]}
            value={type}
            onChange={setType}
          />
        </FormField>

        <FormField label="عنوان" required>
          <input className={inputClass} placeholder="عنوان پیام" value={title} onChange={(e) => setTitle(e.target.value)} />
        </FormField>

        <FormField label="متن" required>
          <textarea className={`${inputClass} min-h-32 py-3`} placeholder="متن پیام برای خانوارها..." value={body} onChange={(e) => setBody(e.target.value)} />
        </FormField>

        {type === 'event' && (
          <FormField label="تاریخ رویداد">
            <input className={inputClass} placeholder="۱۴۰۴/۰۳/۰۱" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
          </FormField>
        )}

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="h-5 w-5 accent-primary" checked={isPinned} onChange={(e) => setIsPinned(e.target.checked)} />
          سنجاق در صفحه خانه
        </label>

        <SoftButton disabled={saving} onClick={submit}>
          <Save className="h-5 w-5" />
          انتشار پیام
        </SoftButton>
      </div>
    </AppShell>
  )
}
