import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormField } from '../../components/FormField'
import { inputClass } from '../../components/formFieldStyles'
import { SoftButton } from '../../components/SoftButton'
import { fetchSettings, updateSettings } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonSettingsPage } from '../../components/skeleton'
import { formatAmountInput, formatTomanWithSuffix, parseAmountInput } from '../../utils/format'
import { AmountInput } from '../../components/AmountInput'
import { ShamsiDate } from '../../components/ShamsiDate'
import { dueTypeLabels } from '../../utils/performance'

export function SettingsPage() {
  const { data, loading, reload } = useFetch(fetchSettings, [])

  const [villageName, setVillageName] = useState('')
  const [monthlyAmount, setMonthlyAmount] = useState('')
  const [monthlyDueDay, setMonthlyDueDay] = useState('')
  const [newDueType, setNewDueType] = useState('annual')
  const [newDueTitle, setNewDueTitle] = useState('')
  const [newDueAmount, setNewDueAmount] = useState('')
  const [newDueDate, setNewDueDate] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!data) return
    setVillageName(data.villageName)
    setMonthlyAmount(formatAmountInput(data.monthlyAmount))
    setMonthlyDueDay(String(data.monthlyDueDay))
  }, [data])

  const monthly = data?.dueDefinitions.find((d) => d.type === 'monthly')
  const others = data?.dueDefinitions.filter((d) => d.type !== 'monthly') ?? []

  const save = async () => {
    setSaving(true)
    try {
      const payload: Record<string, unknown> = {
        village_name: villageName,
        monthly_amount: parseAmountInput(monthlyAmount),
        monthly_due_day: parseInt(monthlyDueDay, 10) || 1,
      }
      if (newDueTitle.trim() && parseAmountInput(newDueAmount) > 0) {
        payload.due_definition = {
          type: newDueType,
          title: newDueTitle.trim(),
          amount: parseAmountInput(newDueAmount),
          due_date: newDueDate.trim() || null,
        }
      }
      await updateSettings(payload)
      setNewDueTitle('')
      setNewDueAmount('')
      setNewDueDate('')
      await reload()
    } finally {
      setSaving(false)
    }
  }

  if (loading || !data) {
    return (
      <AppShell>
        <SkeletonSettingsPage />
      </AppShell>
    )
  }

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
              <input className={inputClass} value={villageName} onChange={(e) => setVillageName(e.target.value)} />
            </FormField>
            <FormField label="مبلغ ماهانه (ثابت برای همه)" hint="عوارض ماهانه صندوق محل">
              <AmountInput value={monthlyAmount} onChange={setMonthlyAmount} />
            </FormField>
            <FormField label="روز سررسید ماهانه">
              <input className={inputClass} value={monthlyDueDay} onChange={(e) => setMonthlyDueDay(e.target.value)} dir="ltr" />
            </FormField>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <h2 className="mb-4 font-semibold">پرداخت‌های تعریف‌شده</h2>
          <div className="space-y-3">
            {data.dueDefinitions.map((def) => (
              <div key={def.id} className="rounded-xl bg-background p-3 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">{def.title}</span>
                  <span className="text-primary">{formatTomanWithSuffix(def.amount)}</span>
                </div>
                <p className="mt-1 text-xs text-text-muted">
                  {dueTypeLabels[def.type]}
                  {def.dueDate ? (
                    <>
                      {' · سررسید '}
                      <ShamsiDate value={def.dueDate} />
                    </>
                  ) : null}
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
              <select className={inputClass} value={newDueType} onChange={(e) => setNewDueType(e.target.value)}>
                <option value="annual">سالانه</option>
                <option value="one_time">یک‌بار</option>
              </select>
            </FormField>
            <FormField label="عنوان">
              <input className={inputClass} value={newDueTitle} onChange={(e) => setNewDueTitle(e.target.value)} placeholder={others[0]?.title ?? 'پرداخت سالانه ۱۴۰۵'} />
            </FormField>
            <FormField label="مبلغ (ثابت برای همه)">
              <AmountInput value={newDueAmount} onChange={setNewDueAmount} placeholder="2,000,000" />
            </FormField>
            <FormField label="تاریخ سررسید">
              <input className={inputClass} value={newDueDate} onChange={(e) => setNewDueDate(e.target.value)} placeholder="۱۴۰۵/۰۶/۳۱" />
            </FormField>
          </div>
        </section>

        <p className="text-center text-xs text-text-muted">
          ماهانه فعلی: {formatTomanWithSuffix(monthly?.amount ?? 0)} · روز {data.monthlyDueDay}
        </p>

        <SoftButton disabled={saving} onClick={save}>
          <Save className="h-5 w-5" />
          ذخیره تنظیمات
        </SoftButton>
      </div>
    </AppShell>
  )
}
