import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Calendar, Save } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormField, inputClass } from '../../components/FormField'
import { SegmentedFund } from '../../components/SegmentedFund'
import { SoftButton } from '../../components/SoftButton'
import type { Fund } from '../../types'

export function IncomeCreatePage() {
  const navigate = useNavigate()
  const [fund, setFund] = useState<Fund | null>('mosque')

  return (
    <AppShell>
      <div className="bg-primary px-4 pb-8 pt-4 text-white">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => navigate('/incomes')} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
            <ArrowRight className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold">ثبت درآمد جدید</h1>
        </div>
      </div>

      <div className="mx-4 -mt-4 space-y-5 rounded-2xl border border-border bg-surface p-4 shadow-sm">
        <FormField label="برای کدام صندوق؟" required>
          <SegmentedFund value={fund} onChange={setFund} />
        </FormField>
        <FormField label="عنوان" required>
          <input className={inputClass} placeholder="مثال: کمک مردمی، اجاره سالن، نذورات..." />
        </FormField>
        <FormField label="مبلغ (تومان)" required>
          <div className="flex overflow-hidden rounded-xl border border-border">
            <span className="flex items-center border-e border-border bg-background px-3 text-sm text-text-muted">تومان</span>
            <input className="min-h-12 flex-1 px-4 text-sm outline-none" placeholder="مثال: ۱,۵۰۰,۰۰۰" dir="ltr" />
          </div>
        </FormField>
        <FormField label="تاریخ" required>
          <div className="relative">
            <Calendar className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input className={`${inputClass} ps-10`} placeholder="مثال: ۱۴۰۳/۰۳/۲۵" />
          </div>
        </FormField>
        <FormField label="توضیحات (اختیاری)">
          <textarea className={`${inputClass} min-h-24 py-3`} placeholder="توضیحات تکمیلی..." />
        </FormField>
        <SoftButton onClick={() => navigate('/incomes')}>
          <Save className="h-5 w-5" />
          ذخیره
        </SoftButton>
      </div>
    </AppShell>
  )
}

export function ExpenseCreatePage() {
  const navigate = useNavigate()
  const [fund, setFund] = useState<Fund | null>('place')

  return (
    <AppShell>
      <PageHeader title="ثبت هزینه جدید" backTo="/council/expenses" />

      <div className="space-y-5 px-4 py-6">
        <FormField label="برای کدام صندوق؟" required>
          <SegmentedFund value={fund} onChange={setFund} />
        </FormField>
        <FormField label="عنوان" required>
          <input className={inputClass} placeholder="مثال: تعمیرات آبرسانی" />
        </FormField>
        <FormField label="مبلغ (تومان)" required>
          <input className={inputClass} placeholder="مثال: ۱,۲۰۰,۰۰۰" dir="ltr" />
        </FormField>
        <FormField label="تاریخ" required>
          <input className={inputClass} placeholder="۱۴۰۴/۰۲/۱۰" />
        </FormField>
        <FormField label="دسته‌بندی (اختیاری)">
          <input className={inputClass} placeholder="زیرساخت، اداری..." />
        </FormField>
        <FormField label="توضیحات (اختیاری)">
          <textarea className={`${inputClass} min-h-24 py-3`} />
        </FormField>
        <SoftButton onClick={() => navigate('/council/expenses')}>
          <Save className="h-5 w-5" />
          ذخیره
        </SoftButton>
      </div>
    </AppShell>
  )
}
