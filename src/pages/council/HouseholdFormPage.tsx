import { useNavigate, useParams } from 'react-router-dom'
import { Save } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormField, inputClass } from '../../components/FormField'
import { SoftButton } from '../../components/SoftButton'
import { households } from '../../mock/data'

export function HouseholdFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const user = isEdit ? households.find((h) => h.id === Number(id)) : null

  return (
    <AppShell>
      <PageHeader
        title={isEdit ? 'ویرایش خانوار' : 'افزودن خانوار'}
        backTo="/council/households"
      />

      <div className="space-y-5 px-4 py-6">
        <FormField label="نام">
          <input className={inputClass} defaultValue={user?.firstName} />
        </FormField>
        <FormField label="نام خانوادگی">
          <input className={inputClass} defaultValue={user?.lastName} />
        </FormField>
        <FormField label="شماره موبایل">
          <input className={inputClass} defaultValue={user?.mobile} dir="ltr" />
        </FormField>
        <FormField label="آدرس (اختیاری)">
          <input className={inputClass} defaultValue={user?.address} />
        </FormField>
        <FormField label="یادداشت (اختیاری)">
          <textarea className={`${inputClass} min-h-20 py-3`} defaultValue={user?.notes} />
        </FormField>
        <FormField label="تاریخ عضویت" required hint="فقط پرداخت‌ها و بدهی‌های بعد از این تاریخ محاسبه می‌شود.">
          <input className={inputClass} defaultValue={user?.joinedAt ?? '1404/02/22'} placeholder="۱۴۰۴/۰۲/۲۲" />
        </FormField>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" defaultChecked={user?.isActive ?? true} className="h-5 w-5 accent-primary" />
          فعال
        </label>
        <SoftButton onClick={() => navigate('/council/households')}>
          <Save className="h-5 w-5" />
          ذخیره
        </SoftButton>
      </div>
    </AppShell>
  )
}
