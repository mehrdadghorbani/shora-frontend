import { Link, useNavigate } from 'react-router-dom'
import { Landmark } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { SoftButton } from '../../components/SoftButton'
import { FormField, inputClass } from '../../components/FormField'
import { useAuth } from '../../context/AuthContext'

export function RegisterPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleRegister = () => {
    login('household')
    navigate('/')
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
            <FormField label="نام">
              <input className={inputClass} placeholder="نام" />
            </FormField>
            <FormField label="نام خانوادگی">
              <input className={inputClass} placeholder="نام خانوادگی" />
            </FormField>
            <FormField label="شماره موبایل">
              <input className={inputClass} placeholder="09123456789" dir="ltr" />
            </FormField>
            <FormField label="رمز عبور">
              <input type="password" className={inputClass} placeholder="رمز عبور" />
            </FormField>
            <SoftButton onClick={handleRegister}>ثبت‌نام</SoftButton>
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
