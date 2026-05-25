import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Save } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormErrorBanner } from '../../components/FormErrorBanner'
import { FormField } from '../../components/FormField'
import { fieldInputClass } from '../../components/formFieldStyles'
import { SoftButton } from '../../components/SoftButton'
import { createHousehold, fetchHouseholds, updateHousehold } from '../../api/data'
import { formatShamsiDate, toApiDateString } from '../../utils/jalali'
import { useFetch } from '../../hooks/useFetch'
import { useFormErrors } from '../../hooks/useFormErrors'
import { SkeletonFormFields } from '../../components/skeleton'

export function HouseholdFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const userId = isEdit ? Number(id) : null

  const { data: householdsData, loading } = useFetch(
    () => (isEdit ? fetchHouseholds().then((r) => r.data) : Promise.resolve([])),
    [id],
  )
  const households = householdsData ?? []

  const user = isEdit ? households.find((h) => h.id === userId) : null

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [mobile, setMobile] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [joinedAt, setJoinedAt] = useState('1404/02/22')
  const [isActive, setIsActive] = useState(true)
  const [password, setPassword] = useState('')
  const [saving, setSaving] = useState(false)
  const { formError, hasFieldErrors, clearErrors, clearFieldError, handleSubmitError, getError } = useFormErrors({
    fieldOrder: ['first_name', 'last_name', 'mobile', 'password', 'address', 'notes', 'joined_at'],
  })

  useEffect(() => {
    if (!user) return
    setFirstName(user.firstName)
    setLastName(user.lastName)
    setMobile(user.mobile)
    setAddress(user.address ?? '')
    setNotes(user.notes ?? '')
    setJoinedAt(formatShamsiDate(user.joinedAt) || '1404/02/22')
    setIsActive(user.isActive)
  }, [user])

  const payload = () => ({
    first_name: firstName.trim(),
    last_name: lastName.trim(),
    mobile: mobile.trim(),
    address: address.trim() || null,
    notes: notes.trim() || null,
    joined_at: toApiDateString(joinedAt),
    is_active: isActive,
    ...(!isEdit && password ? { password } : password ? { password } : {}),
  })

  const save = async () => {
    clearErrors()
    setSaving(true)
    try {
      if (isEdit && userId) {
        await updateHousehold(userId, payload())
      } else {
        await createHousehold(payload())
      }
      navigate('/council/households')
    } catch (e) {
      handleSubmitError(e, 'ذخیره خانوار ناموفق بود.')
    } finally {
      setSaving(false)
    }
  }

  if (isEdit && loading) {
    return (
      <AppShell>
        <PageHeader title="ویرایش خانوار" backTo="/council/households" />
        <div className="px-4 py-6">
          <SkeletonFormFields rows={6} />
        </div>
      </AppShell>
    )
  }

  if (isEdit && !loading && !user) {
    return (
      <AppShell>
        <PageHeader title="ویرایش خانوار" backTo="/council/households" />
        <p className="p-4 text-center text-text-muted">خانوار یافت نشد</p>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <PageHeader
        title={isEdit ? 'ویرایش خانوار' : 'افزودن خانوار'}
        backTo="/council/households"
      />

      <div className="space-y-5 px-4 py-6">
        <FormErrorBanner message={formError} show={!hasFieldErrors} />

        <FormField label="نام" fieldKey="first_name" error={getError('first_name')}>
          <input
            className={fieldInputClass(getError('first_name'))}
            value={firstName}
            onChange={(e) => {
              clearFieldError('first_name')
              setFirstName(e.target.value)
            }}
          />
        </FormField>
        <FormField label="نام خانوادگی" fieldKey="last_name" error={getError('last_name')}>
          <input
            className={fieldInputClass(getError('last_name'))}
            value={lastName}
            onChange={(e) => {
              clearFieldError('last_name')
              setLastName(e.target.value)
            }}
          />
        </FormField>
        <FormField label="شماره موبایل" fieldKey="mobile" error={getError('mobile')}>
          <input
            className={fieldInputClass(getError('mobile'))}
            value={mobile}
            onChange={(e) => {
              clearFieldError('mobile')
              setMobile(e.target.value)
            }}
            dir="ltr"
          />
        </FormField>
        {!isEdit && (
          <FormField label="رمز عبور" fieldKey="password" required error={getError('password')}>
            <input
              className={fieldInputClass(getError('password'))}
              type="password"
              value={password}
              onChange={(e) => {
                clearFieldError('password')
                setPassword(e.target.value)
              }}
              dir="ltr"
            />
          </FormField>
        )}
        {isEdit && (
          <FormField label="رمز عبور جدید (اختیاری)" fieldKey="password" error={getError('password')}>
            <input
              className={fieldInputClass(getError('password'))}
              type="password"
              value={password}
              onChange={(e) => {
                clearFieldError('password')
                setPassword(e.target.value)
              }}
              dir="ltr"
            />
          </FormField>
        )}
        <FormField label="آدرس (اختیاری)" fieldKey="address" error={getError('address')}>
          <input
            className={fieldInputClass(getError('address'))}
            value={address}
            onChange={(e) => {
              clearFieldError('address')
              setAddress(e.target.value)
            }}
          />
        </FormField>
        <FormField label="یادداشت (اختیاری)" fieldKey="notes" error={getError('notes')}>
          <textarea
            className={`${fieldInputClass(getError('notes'))} min-h-20 py-3`}
            value={notes}
            onChange={(e) => {
              clearFieldError('notes')
              setNotes(e.target.value)
            }}
          />
        </FormField>
        <FormField
          label="تاریخ عضویت"
          fieldKey="joined_at"
          required
          hint={
            getError('joined_at')
              ? undefined
              : 'پرداخت‌ها و بدهی‌های محل از این تاریخ یا تاریخ شروع فعالیت عضو در گروه (هرکدام دیرتر باشد) محاسبه می‌شود.'
          }
          error={getError('joined_at')}
        >
          <input
            className={fieldInputClass(getError('joined_at'))}
            value={joinedAt}
            onChange={(e) => {
              clearFieldError('joined_at')
              setJoinedAt(e.target.value)
            }}
            placeholder="۱۴۰۴/۰۲/۲۲"
          />
        </FormField>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="h-5 w-5 accent-primary" />
          فعال
        </label>
        <SoftButton disabled={saving} onClick={save}>
          <Save className="h-5 w-5" />
          ذخیره
        </SoftButton>
      </div>
    </AppShell>
  )
}
