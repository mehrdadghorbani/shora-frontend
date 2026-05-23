import { Save } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormField, inputClass } from '../../components/FormField'
import { SoftButton } from '../../components/SoftButton'
import { dueDefinitions, settings } from '../../mock/data'
import { formatTomanWithSuffix } from '../../utils/format'
import { dueTypeLabels } from '../../utils/performance'

export function SettingsPage() {
  const monthly = dueDefinitions.find((d) => d.type === 'monthly')
  const others = dueDefinitions.filter((d) => d.type !== 'monthly')

  return (
    <AppShell>
      <PageHeader title="تنظیمات مالی محل" subtitle="تعریف پرداخت‌ها — فقط صندوق محل" backTo="/council" />

      <div className="space-y-6 px-4 py-6">
        <div className="rounded-xl bg-primary-light px-3 py-2 text-sm text-primary">
          مبالغ برای همه خانوارها یکسان است. مسجد در سیستم بدهکاری نیست.
        </div>

        <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <h2 className="mb-4 font-semibold">تنظیمات عمومی</h2>
          <div className="space-y-4">
            <FormField label="نام روستا">
              <input className={inputClass} defaultValue={settings.villageName} />
            </FormField>
            <FormField label="مبلغ ماهانه (ثابت برای همه)" hint="عوارض ماهانه صندوق محل">
              <input className={inputClass} defaultValue={String(settings.monthlyAmount)} dir="ltr" />
            </FormField>
            <FormField label="روز سررسید ماهانه">
              <input className={inputClass} defaultValue={String(settings.monthlyDueDay)} dir="ltr" />
            </FormField>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <h2 className="mb-4 font-semibold">پرداخت‌های تعریف‌شده</h2>
          <div className="space-y-3">
            {dueDefinitions.map((def) => (
              <div key={def.id} className="rounded-xl bg-background p-3 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">{def.title}</span>
                  <span className="text-primary">{formatTomanWithSuffix(def.amount)}</span>
                </div>
                <p className="mt-1 text-xs text-text-muted">
                  {dueTypeLabels[def.type]}
                  {def.dueDate ? ` · سررسید ${def.dueDate}` : ''}
                  {def.isActive ? '' : ' · غیرفعال'}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <h2 className="mb-4 font-semibold">افزودن پرداخت دوره‌ای</h2>
          <div className="space-y-4">
            <FormField label="نوع">
              <select className={inputClass} defaultValue="annual">
                <option value="annual">سالانه</option>
                <option value="one_time">یک‌بار</option>
              </select>
            </FormField>
            <FormField label="عنوان">
              <input className={inputClass} placeholder={others[0]?.title ?? 'پرداخت سالانه ۱۴۰۵'} />
            </FormField>
            <FormField label="مبلغ (ثابت برای همه)">
              <input className={inputClass} placeholder="۲,۰۰۰,۰۰۰" dir="ltr" />
            </FormField>
            <FormField label="تاریخ سررسید">
              <input className={inputClass} placeholder="۱۴۰۵/۰۶/۳۱" />
            </FormField>
          </div>
        </section>

        <p className="text-center text-xs text-text-muted">
          ماهانه فعلی: {formatTomanWithSuffix(monthly?.amount ?? 0)} · روز {settings.monthlyDueDay}
        </p>

        <SoftButton>
          <Save className="h-5 w-5" />
          ذخیره تنظیمات
        </SoftButton>
      </div>
    </AppShell>
  )
}
