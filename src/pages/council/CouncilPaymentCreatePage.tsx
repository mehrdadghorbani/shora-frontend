import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Save, Upload } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormField } from '../../components/FormField'
import { inputClass } from '../../components/formFieldStyles'
import { SegmentedFund } from '../../components/SegmentedFund'
import { SoftButton } from '../../components/SoftButton'
import { createPayment, fetchHouseholds } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonFormFields } from '../../components/skeleton'
import { AmountInput } from '../../components/AmountInput'
import { parseAmountInput } from '../../utils/format'
import type { Fund } from '../../types'

export function CouncilPaymentCreatePage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const defaultUserId = searchParams.get('userId') ?? ''
  const incomeId = searchParams.get('incomeId') ?? ''
  const defaultFund = searchParams.get('fund') === 'mosque' ? 'mosque' : 'place'
  const [fund, setFund] = useState<Fund | null>(defaultFund)
  const [userId, setUserId] = useState(defaultUserId)
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const { data, loading } = useFetch(
    () => fetchHouseholds().then((r) => r.data),
    [],
  )
  const households = data ?? []

  const submit = async () => {
    if (!fund || !userId) return
    setSaving(true)
    try {
      const fd = new FormData()
      fd.append('user_id', userId)
      fd.append('fund', fund)
      fd.append('amount', String(parseAmountInput(amount)))
      if (description.trim()) fd.append('description', description.trim())
      if (incomeId) fd.append('income_id', incomeId)
      const file = fileRef.current?.files?.[0]
      if (file) fd.append('receipt', file)
      await createPayment(fd)
      navigate(incomeId ? `/council/incomes/${incomeId}` : '/incomes')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppShell>
      <PageHeader
        title="ثبت واریزی برای خانوار"
        subtitle={incomeId ? 'واریزی به این درآمد مرتبط می‌شود' : 'واریزی شورا بلافاصله تایید می‌شود'}
        backTo={incomeId ? `/council/incomes/${incomeId}` : '/incomes'}
      />

      <div className="space-y-5 px-4 py-6">
        {loading ? (
          <SkeletonFormFields rows={4} />
        ) : (
          <>
            <FormField label="خانوار" required>
              <select className={inputClass} value={userId} onChange={(e) => setUserId(e.target.value)}>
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
              <AmountInput withPrefix value={amount} onChange={setAmount} placeholder="500,000" />
            </FormField>

            <FormField label="توضیحات (اختیاری)">
              <textarea className={`${inputClass} min-h-24 py-3`} placeholder="توضیحات..." value={description} onChange={(e) => setDescription(e.target.value)} />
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

            <SoftButton disabled={saving || !fund || !userId || parseAmountInput(amount) < 1} onClick={submit}>
              <Save className="h-5 w-5" />
              ثبت و تایید
            </SoftButton>
          </>
        )}
      </div>
    </AppShell>
  )
}
