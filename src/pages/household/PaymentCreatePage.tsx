import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Save, Upload } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormField } from '../../components/FormField'
import { inputClass } from '../../components/formFieldStyles'
import { SegmentedFund } from '../../components/SegmentedFund'
import { SoftButton } from '../../components/SoftButton'
import { createPayment } from '../../api/data'
import { AmountInput } from '../../components/AmountInput'
import { parseAmountInput } from '../../utils/format'
import type { Fund } from '../../types'

export function PaymentCreatePage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const incomeId = searchParams.get('incomeId')
  const initialFund = searchParams.get('fund') === 'mosque' ? 'mosque' : 'place'
  const [fund, setFund] = useState<Fund | null>(initialFund)
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const backTo = incomeId ? `/incomes/${incomeId}` : '/incomes'

  const submit = async () => {
    if (!fund) return
    setSaving(true)
    try {
      const fd = new FormData()
      fd.append('fund', fund)
      fd.append('amount', String(parseAmountInput(amount)))
      if (description.trim()) fd.append('description', description.trim())
      if (incomeId) fd.append('income_id', incomeId)
      const file = fileRef.current?.files?.[0]
      if (file) fd.append('receipt', file)
      await createPayment(fd)
      navigate(backTo)
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppShell>
      <PageHeader
        title={incomeId ? 'ثبت واریزی سرانه' : 'ثبت واریزی جدید'}
        backTo={backTo}
        subtitle={incomeId ? 'این واریزی به سرانه گروه شما مرتبط می‌شود' : undefined}
      />

      <div className="space-y-5 px-4 py-6">
        <FormField label="برای کدام صندوق؟" required>
          <SegmentedFund value={fund} onChange={setFund} />
        </FormField>

        <FormField label="مبلغ (تومان)" required>
          <AmountInput withPrefix value={amount} onChange={setAmount} placeholder="500,000" />
        </FormField>

        <FormField label="توضیحات (اختیاری)">
          <textarea
            className={`${inputClass} min-h-24 py-3`}
            placeholder="توضیحات..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </FormField>

        <FormField label="عکس فیش (اختیاری)">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex min-h-24 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background text-sm text-text-muted"
          >
            <Upload className="h-6 w-6" />
            انتخاب تصویر
          </button>
        </FormField>

        <SoftButton disabled={saving || !fund || parseAmountInput(amount) < 1} onClick={submit}>
          <Save className="h-5 w-5" />
          ثبت واریزی
        </SoftButton>
      </div>
    </AppShell>
  )
}
