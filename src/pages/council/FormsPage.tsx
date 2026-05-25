export { IncomeCreatePage } from './IncomeCreatePage'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Save } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormField } from '../../components/FormField'
import { fieldInputClass } from '../../components/formFieldStyles'
import { FormErrorBanner } from '../../components/FormErrorBanner'
import { SegmentedFund } from '../../components/SegmentedFund'
import { SoftButton } from '../../components/SoftButton'
import { createExpense } from '../../api/data'
import { useFormErrors } from '../../hooks/useFormErrors'
import { toApiDateString } from '../../utils/jalali'
import { parseAmountInput } from '../../utils/format'
import { AmountInput } from '../../components/AmountInput'
import type { Fund } from '../../types'

export function ExpenseCreatePage() {
  const navigate = useNavigate()
  const [fund, setFund] = useState<Fund | null>('place')
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)
  const { formError, hasFieldErrors, clearErrors, clearFieldError, handleSubmitError, getError } = useFormErrors({
    fieldOrder: ['fund', 'title', 'amount', 'date', 'category', 'description'],
  })

  const submit = async () => {
    if (!fund) return
    clearErrors()
    setSaving(true)
    try {
      await createExpense({
        fund,
        title: title.trim(),
        amount: parseAmountInput(amount),
        date: toApiDateString(date),
        category: category.trim() || null,
        description: description.trim() || null,
      })
      navigate('/council/expenses')
    } catch (e) {
      handleSubmitError(e, 'ثبت هزینه ناموفق بود.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppShell>
      <PageHeader title="ثبت هزینه جدید" backTo="/council/expenses" />

      <div className="space-y-5 px-4 py-6">
        <FormErrorBanner message={formError} show={!hasFieldErrors} />
        <FormField label="برای کدام صندوق؟" fieldKey="fund" required error={getError('fund')}>
          <SegmentedFund value={fund} onChange={(v) => { clearFieldError('fund'); setFund(v) }} />
        </FormField>
        <FormField label="عنوان" fieldKey="title" required error={getError('title')}>
          <input className={fieldInputClass(getError('title'))} placeholder="مثال: تعمیرات آبرسانی" value={title} onChange={(e) => { clearFieldError('title'); setTitle(e.target.value) }} />
        </FormField>
        <FormField label="مبلغ (تومان)" fieldKey="amount" required error={getError('amount')}>
          <AmountInput error={Boolean(getError('amount'))} value={amount} onChange={(v) => { clearFieldError('amount'); setAmount(v) }} placeholder="1,200,000" />
        </FormField>
        <FormField label="تاریخ" fieldKey="date" required error={getError('date')}>
          <input className={fieldInputClass(getError('date'))} placeholder="۱۴۰۴/۰۲/۱۰" value={date} onChange={(e) => { clearFieldError('date'); setDate(e.target.value) }} />
        </FormField>
        <FormField label="دسته‌بندی (اختیاری)" fieldKey="category" error={getError('category')}>
          <input className={fieldInputClass(getError('category'))} placeholder="زیرساخت، اداری..." value={category} onChange={(e) => { clearFieldError('category'); setCategory(e.target.value) }} />
        </FormField>
        <FormField label="توضیحات (اختیاری)" fieldKey="description" error={getError('description')}>
          <textarea className={`${fieldInputClass(getError('description'))} min-h-24 py-3`} value={description} onChange={(e) => { clearFieldError('description'); setDescription(e.target.value) }} />
        </FormField>
        <FormErrorBanner message={formError} show={hasFieldErrors} />
        <SoftButton disabled={saving || !fund || !title.trim() || parseAmountInput(amount) < 1 || !date.trim()} onClick={submit}>
          <Save className="h-5 w-5" />
          ذخیره
        </SoftButton>
      </div>
    </AppShell>
  )
}
