import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, FileImage, Plus } from "lucide-react";
import { AppShell } from "../../components/AppShell";
import { PageHeader } from "../../components/PageHeader";
import { StatusBadge } from "../../components/StatusBadge";
import { FundBadge } from "../../components/FundBadge";
import { SoftButton } from "../../components/SoftButton";
import { FormField, inputClass } from "../../components/FormField";
import { payments as initialPayments } from "../../mock/data";
import { formatTomanWithSuffix } from "../../utils/format";
import type { Fund, Payment } from "../../types";

export function PendingPaymentsPage() {
  const [items, setItems] = useState<Payment[]>(() =>
    initialPayments.filter((p) => p.status === "pending"),
  );
  const [rejectId, setRejectId] = useState<number | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const approve = (id: number) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const reject = () => {
    if (rejectId === null) return;
    setItems((prev) => prev.filter((p) => p.id !== rejectId));
    setRejectId(null);
    setRejectReason("");
  };

  return (
    <AppShell>
      <PageHeader
        title="واریزی‌های در انتظار"
        backTo="/council"
        action={
          <Link to="/council/payments/new" className="text-primary">
            <Plus className="h-6 w-6" />
          </Link>
        }
      />

      <div className="space-y-4 px-4 py-4">
        <div className="flex items-center gap-2 rounded-xl bg-warning-bg px-4 py-3 text-sm text-warning-text">
          <AlertTriangle className="h-5 w-5" />
          {items.length} واریزی در انتظار تایید
        </div>

        <div className="space-y-3">
          {items.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
            >
              <div className="flex gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-background">
                  <FileImage className="h-6 w-6 text-text-muted" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold">{p.userName}</h3>
                    <StatusBadge status="pending" />
                  </div>
                  <p className="mt-1 text-primary">
                    {formatTomanWithSuffix(p.amount)}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">
                    تاریخ: {p.date}
                  </p>
                  <div className="mt-2">
                    <FundBadge fund={p.fund as Fund} />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <SoftButton
                      variant="success"
                      className="!h-10 !text-sm"
                      onClick={() => approve(p.id)}
                    >
                      تایید
                    </SoftButton>
                    <SoftButton
                      variant="danger"
                      className="!h-10 !text-sm"
                      onClick={() => setRejectId(p.id)}
                    >
                      رد
                    </SoftButton>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <p className="py-8 text-center text-text-muted">
            واریزی در انتظاری نیست
          </p>
        )}
      </div>

      {rejectId !== null && (
        <div className="fixed inset-0 z-100 flex items-end justify-center bg-black/30 p-4">
          <div className="w-full max-w-[556px] rounded-2xl bg-surface p-4 shadow-lg">
            <h3 className="font-semibold">رد واریزی</h3>
            <p className="mt-1 text-sm text-text-muted">دلیل رد (اختیاری)</p>
            <FormField label="">
              <textarea
                className={`${inputClass} mt-3 min-h-24 py-3`}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="مثلاً: مبلغ با فیش مطابقت ندارد"
              />
            </FormField>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <SoftButton
                variant="outline"
                className="!h-11 !text-sm"
                onClick={() => setRejectId(null)}
              >
                انصراف
              </SoftButton>
              <SoftButton
                variant="danger"
                className="!h-11 !text-sm"
                onClick={reject}
              >
                ثبت رد
              </SoftButton>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
