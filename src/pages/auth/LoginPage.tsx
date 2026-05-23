import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Landmark, Lock, Smartphone } from "lucide-react";
import { AppShell } from "../../components/AppShell";
import { SoftButton } from "../../components/SoftButton";
import { FormField, inputClass } from "../../components/FormField";
import { useAuth } from "../../context/AuthContext";
import type { Role } from "../../types";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState<Role>("household");

  const handleLogin = () => {
    login(role);
    navigate(role === "council" ? "/council" : "/");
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
            <FormField label="شماره موبایل">
              <div className="relative">
                <Smartphone className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  className={`${inputClass} ps-10`}
                  placeholder="مثال: 09123456789"
                  dir="ltr"
                />
              </div>
            </FormField>

            <FormField label="رمز عبور">
              <div className="relative">
                <Lock className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  type="password"
                  className={`${inputClass} ps-10`}
                  placeholder="رمز عبور خود را وارد کنید"
                />
              </div>
            </FormField>

            <div className="rounded-xl bg-background p-3">
              <p className="mb-2 text-xs text-text-muted">
                ورود آزمایشی (موکاپ):
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole("household")}
                  className={`min-h-10 rounded-lg text-sm ${role === "household" ? "bg-primary text-white" : "bg-surface border border-border"}`}
                >
                  خانوار
                </button>
                <button
                  type="button"
                  onClick={() => setRole("council")}
                  className={`min-h-10 rounded-lg text-sm ${role === "council" ? "bg-primary text-white" : "bg-surface border border-border"}`}
                >
                  شورا
                </button>
              </div>
            </div>

            <SoftButton onClick={handleLogin}>ورود</SoftButton>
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
