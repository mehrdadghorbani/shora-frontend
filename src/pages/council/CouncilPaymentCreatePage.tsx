import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Save, Upload } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormField, inputClass } from '../../components/FormField'
import { SegmentedFund } from '../../components/SegmentedFund'
import { SoftButton } from '../../components/SoftButton'
import { households } from '../../mock/data'
import type { Fund } from '../../types'

export function CouncilPaymentCreatePage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [fund, setFund] = useState<Fund | null>('place')
  const defaultUserId = searchParams.get('userId') ?? ''

  return (
    <AppShell>
      <PageHeader title="ثبت واریزی برای خانوار" subtitle="واریزی شورا بلافاصله تایید می‌شود" backTo="/council/pending" />

      <div className="space-y-5 px-4 py-6">
        <FormField label="خانوار" required>
          <select className={inputClass} defaultValue={defaultUserId}>
            <option value="">انتخاب خانوار</option>
            {households.filter((h) => h.isActive).map((h) => (
              <option key={h.id} value={h.id}>
                {h.firstName} {h.lastName} — {h.mobile}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="برای کدام صندوق؟" required>
          <SegmentedFund value={fund} onChange={setFund} />
        </FormField>

        <FormField label="مبلغ (تومان)" required>
          <div className="flex overflow-hidden rounded-xl border border-border">
            <span className="flex items-center border-e border-border bg-background px-3 text-sm text-text-muted">تومان</span>
            <input className="min-h-12 flex-1 px-4 text-sm outline-none" placeholder="مثال: ۵۰۰,۰۰۰" dir="ltr" />
          </div>
        </FormField>

        <FormField label="توضیحات (اختیاری)">
          <textarea className={`${inputClass} min-h-24 py-3`} placeholder="توضیحات..." />
        </FormField>

        <FormField label="عکس فیش (اختیاری)">
          <button type="button" className="flex min-h-24 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background text-sm text-text-muted">
            <Upload className="h-6 w-6" />
            انتخاب تصویر
          </button>
        </FormField>

        <SoftButton onClick={() => navigate('/council/pending')}>
          <Save className="h-5 w-5" />
          ثبت و تایید
        </SoftButton>
      </div>
    </AppShell>
  )
}
