import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Landmark } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { SoftButton } from '../../components/SoftButton'
import { FormField } from '../../components/FormField'
import { fieldInputClass } from '../../components/formFieldStyles'
import { FormErrorBanner } from '../../components/FormErrorBanner'
import { useAuth } from '../../context/AuthContext'
import { useFormErrors } from '../../hooks/useFormErrors'

export function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { formError, hasFieldErrors, clearErrors, clearFieldError, handleSubmitError, getError } = useFormErrors({
    fieldOrder: ['first_name', 'last_name', 'mobile', 'password'],
  })

  const handleRegister = async () => {
    clearErrors()
    setSubmitting(true)
    try {
      await register({ mobile: mobile.trim(), password, firstName, lastName })
      navigate('/')
    } catch (e) {
      handleSubmitError(e, 'ثبت‌نام ناموفق بود.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AppShell>
      <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-8">
        <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light">
              <Landmark className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-xl font-bold">ثبت‌نام خانوار</h1>
          </div>

          <div className="space-y-4">
            <FormErrorBanner message={formError} show={!hasFieldErrors} />

            <FormField label="نام" fieldKey="first_name" error={getError('first_name')}>
              <input
                className={fieldInputClass(getError('first_name'))}
                placeholder="نام"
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
                placeholder="نام خانوادگی"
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
                placeholder="09123456789"
                dir="ltr"
                value={mobile}
                onChange={(e) => {
                  clearFieldError('mobile')
                  setMobile(e.target.value)
                }}
              />
            </FormField>
            <FormField label="رمز عبور" fieldKey="password" error={getError('password')}>
              <input
                type="password"
                className={fieldInputClass(getError('password'))}
                placeholder="رمز عبور"
                value={password}
                onChange={(e) => {
                  clearFieldError('password')
                  setPassword(e.target.value)
                }}
              />
            </FormField>

            <FormErrorBanner message={formError} show={hasFieldErrors} />

            <SoftButton onClick={handleRegister} disabled={submitting}>
              {submitting ? 'در حال ثبت‌نام…' : 'ثبت‌نام'}
            </SoftButton>
          </div>

          <p className="mt-6 text-center text-sm text-text-muted">
            حساب دارید؟{' '}
            <Link to="/login" className="font-medium text-primary">
              ورود
            </Link>
          </p>
        </div>
      </div>
    </AppShell>
  )
}
