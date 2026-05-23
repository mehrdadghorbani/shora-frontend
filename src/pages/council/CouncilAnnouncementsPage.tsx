import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Save } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { AnnouncementCard } from '../../components/AnnouncementCard'
import { SoftButton } from '../../components/SoftButton'
import { FormField, inputClass } from '../../components/FormField'
import { FilterChips } from '../../components/FilterChips'
import { announcements } from '../../mock/data'

export function CouncilAnnouncementsPage() {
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

        <div className="space-y-3">
          {announcements.map((item) => (
            <AnnouncementCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </AppShell>
  )
}

export function AnnouncementCreatePage() {
  const navigate = useNavigate()
  const [type, setType] = useState('announcement')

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
          <input className={inputClass} placeholder="عنوان پیام" />
        </FormField>

        <FormField label="متن" required>
          <textarea className={`${inputClass} min-h-32 py-3`} placeholder="متن پیام برای خانوارها..." />
        </FormField>

        {type === 'event' && (
          <FormField label="تاریخ رویداد">
            <input className={inputClass} placeholder="۱۴۰۴/۰۳/۰۱" />
          </FormField>
        )}

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="h-5 w-5 accent-primary" />
          سنجاق در صفحه خانه
        </label>

        <SoftButton onClick={() => navigate('/council/announcements')}>
          <Save className="h-5 w-5" />
          انتشار پیام
        </SoftButton>
      </div>
    </AppShell>
  )
}
