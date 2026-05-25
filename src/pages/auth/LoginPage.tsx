import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Landmark, Lock, Smartphone } from "lucide-react";
import { AppShell } from "../../components/AppShell";
import { SoftButton } from "../../components/SoftButton";
import { FormField } from "../../components/FormField";
import { fieldInputClass } from "../../components/formFieldStyles";
import { FormErrorBanner } from "../../components/FormErrorBanner";
import { useAuth } from "../../context/AuthContext";
import { useFormErrors } from "../../hooks/useFormErrors";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { formError, hasFieldErrors, clearErrors, clearFieldError, handleSubmitError, getError } = useFormErrors({
    fieldOrder: ['mobile', 'password'],
  });

  const handleLogin = async () => {
    clearErrors();
    setSubmitting(true);
    try {
      const user = await login(mobile.trim(), password);
      navigate(user.role === "council" ? "/council" : "/");
    } catch (e) {
      handleSubmitError(e, "ورود ناموفق بود.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell>
      <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-8">
        <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light">
              <Landmark className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-xl font-bold">شورای روستا</h1>
          </div>

          <div className="space-y-4">
            <FormErrorBanner message={formError} show={!hasFieldErrors} />

            <FormField label="شماره موبایل" fieldKey="mobile" error={getError("mobile")}>
              <div className="relative">
                <Smartphone className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  className={`${fieldInputClass(getError("mobile"))} ps-10`}
                  placeholder="مثال: 09123456789"
                  dir="ltr"
                  value={mobile}
                  onChange={(e) => {
                    clearFieldError("mobile");
                    setMobile(e.target.value);
                  }}
                  autoComplete="tel"
                />
              </div>
            </FormField>

            <FormField label="رمز عبور" fieldKey="password" error={getError("password")}>
              <div className="relative">
                <Lock className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  type="password"
                  className={`${fieldInputClass(getError("password"))} ps-10`}
                  placeholder="رمز عبور خود را وارد کنید"
                  value={password}
                  onChange={(e) => {
                    clearFieldError("password");
                    setPassword(e.target.value);
                  }}
                  autoComplete="current-password"
                />
              </div>
            </FormField>

            <FormErrorBanner message={formError} show={hasFieldErrors} />

            <SoftButton onClick={handleLogin} disabled={submitting}>
              {submitting ? "در حال ورود…" : "ورود"}
            </SoftButton>
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm text-text-muted">یا</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Link
            to="/register"
            className="block text-center text-sm font-medium text-primary"
          >
            ثبت‌نام خانوار جدید
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
