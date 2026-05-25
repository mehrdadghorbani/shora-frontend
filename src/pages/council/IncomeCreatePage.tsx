import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Save } from "lucide-react";
import { AppShell } from "../../components/AppShell";
import { FormField } from "../../components/FormField";
import { fieldInputClass, inputClass } from "../../components/formFieldStyles";
import { FormErrorBanner } from "../../components/FormErrorBanner";
import { SegmentedFund } from "../../components/SegmentedFund";
import { SoftButton } from "../../components/SoftButton";
import { createIncome, fetchHouseholds, fetchUserGroups } from "../../api/data";
import { useFetch } from "../../hooks/useFetch";
import { useFormErrors } from "../../hooks/useFormErrors";
import { toApiDateString } from "../../utils/jalali";
import {
  buildMonthKey,
  currentJalaliMonthKey,
  formatMonthPeriodLabel,
  jalaliMonthLabel,
  parseMonthKey,
} from "../../utils/jalali";
import { parseAmountInput } from "../../utils/format";
import { AmountInput } from "../../components/AmountInput";
import type { Fund, IncomeScopeType } from "../../types";

type FormMode = "capita" | "other";

export function IncomeCreatePage() {
  const navigate = useNavigate();
  const initialPeriod = currentJalaliMonthKey();
  const initialParsed = parseMonthKey(initialPeriod);

  const [mode, setMode] = useState<FormMode>("capita");
  const [fund, setFund] = useState<Fund | null>("place");
  const [periodYear, setPeriodYear] = useState(String(initialParsed.year));
  const [periodMonth, setPeriodMonth] = useState(String(initialParsed.month));
  const [userGroupId, setUserGroupId] = useState("");
  const [amountPerMember, setAmountPerMember] = useState("");
  const [scopeType, setScopeType] = useState<IncomeScopeType>("ancillary");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [userId, setUserId] = useState("");
  const [saving, setSaving] = useState(false);

  const {
    formError,
    hasFieldErrors,
    clearErrors,
    clearFieldError,
    handleSubmitError,
    getError,
  } = useFormErrors({
    fieldOrder: [
      "fund",
      "period_key",
      "user_group_id",
      "amount_per_member",
      "scope_type",
      "title",
      "amount",
      "date",
      "user_id",
      "description",
    ],
  });

  const { data: groups } = useFetch(
    () => fetchUserGroups().then((r) => r.data),
    [],
  );
  const { data: households } = useFetch(
    () => fetchHouseholds().then((r) => r.data),
    [],
  );

  const periodKey = buildMonthKey(Number(periodYear), Number(periodMonth));
  const periodLabel = formatMonthPeriodLabel(periodKey);
  const selectedGroup = groups?.find((g) => g.id === Number(userGroupId));
  const memberCount = selectedGroup?.memberCount ?? 0;
  const totalTarget = parseAmountInput(amountPerMember) * memberCount;

  const titlePreview = useMemo(() => {
    if (!selectedGroup || !periodLabel) return "";
    return `سرانه ${periodLabel} — ${selectedGroup.name}`;
  }, [selectedGroup, periodLabel]);

  useEffect(() => {
    if (mode === "capita" && periodKey) {
      setDate(`${periodYear}/${String(periodMonth).padStart(2, "0")}/01`);
    }
  }, [mode, periodKey, periodYear, periodMonth]);

  const submit = async () => {
    if (!fund) return;
    clearErrors();
    setSaving(true);
    try {
      if (mode === "capita") {
        const created = await createIncome({
          fund,
          scope_type: "group",
          period_key: periodKey,
          user_group_id: Number(userGroupId),
          amount_per_member: parseAmountInput(amountPerMember),
          date: toApiDateString(date),
          description: description.trim() || null,
        });
        navigate(`/council/incomes/${created.id}`);
        return;
      }

      const payload: Record<string, unknown> = {
        fund,
        scope_type: scopeType,
        title: title.trim(),
        amount: parseAmountInput(amount),
        date: toApiDateString(date),
        description: description.trim() || null,
      };
      if (scopeType === "user" && userId) payload.user_id = Number(userId);
      const created = await createIncome(payload);
      navigate(
        created.hasCollectionDetail
          ? `/council/incomes/${created.id}`
          : "/incomes",
      );
    } catch (e) {
      handleSubmitError(e, "ثبت درآمد ناموفق بود.");
    } finally {
      setSaving(false);
    }
  };

  const canSaveCapita =
    fund &&
    userGroupId &&
    parseAmountInput(amountPerMember) >= 1 &&
    memberCount > 0 &&
    date.trim();

  return (
    <AppShell>
      <div className="bg-primary px-4 pb-8 pt-4 text-white">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/incomes?view=cash")}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold">ثبت درآمد</h1>
        </div>
      </div>

      <div className="mx-4 -mt-4 space-y-5 rounded-2xl border border-border bg-surface p-4 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMode("capita")}
            className={`min-h-11 rounded-xl border px-2 py-2 text-sm font-medium ${
              mode === "capita"
                ? "border-primary bg-primary-light text-primary"
                : "border-border text-text-muted"
            }`}
          >
            سرانه ماهانه گروه
          </button>
          <button
            type="button"
            onClick={() => setMode("other")}
            className={`min-h-11 rounded-xl border px-2 py-2 text-sm font-medium ${
              mode === "other"
                ? "border-primary bg-primary-light text-primary"
                : "border-border text-text-muted"
            }`}
          >
            سایر درآمدها
          </button>
        </div>

        <FormErrorBanner message={formError} show={!hasFieldErrors} />

        {mode === "capita" ? (
          <>
            <p className="text-sm text-text-muted">
              یک رکورد برای سرانه ماه مشخص ثبت می‌کنید. همه اعضای گروه باید
              بپردازند؛ جمع واریزی‌ها در صفحه جزئیات نمایش داده می‌شود.
            </p>

            <FormField
              label="صندوق"
              fieldKey="fund"
              required
              error={getError("fund")}
            >
              <SegmentedFund
                value={fund}
                onChange={(v) => {
                  clearFieldError("fund");
                  setFund(v);
                }}
              />
            </FormField>

            <FormField
              label="ماه سرانه"
              fieldKey="period_key"
              required
              error={getError("period_key")}
            >
              <div className="grid grid-cols-2 gap-2">
                <input
                  className={fieldInputClass(getError("period_key"))}
                  value={periodYear}
                  onChange={(e) => {
                    clearFieldError("period_key");
                    setPeriodYear(
                      e.target.value.replace(/\D/g, "").slice(0, 4),
                    );
                  }}
                  placeholder="۱۴۰۴"
                  dir="ltr"
                />
                <select
                  className={inputClass}
                  value={periodMonth}
                  onChange={(e) => {
                    clearFieldError("period_key");
                    setPeriodMonth(e.target.value);
                  }}
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                    <option key={m} value={m}>
                      {jalaliMonthLabel(m)}
                    </option>
                  ))}
                </select>
              </div>
            </FormField>

            <FormField
              label="گروه"
              fieldKey="user_group_id"
              required
              error={getError("user_group_id")}
            >
              <select
                className={inputClass}
                value={userGroupId}
                onChange={(e) => {
                  clearFieldError("user_group_id");
                  setUserGroupId(e.target.value);
                }}
              >
                <option value="">انتخاب گروه</option>
                {(groups ?? []).map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({g.memberCount ?? 0} عضو)
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              label="مبلغ سرانه هر عضو (تومان)"
              fieldKey="amount_per_member"
              required
              error={getError("amount_per_member")}
            >
              <AmountInput
                withPrefix
                error={Boolean(getError("amount_per_member"))}
                value={amountPerMember}
                onChange={(v) => {
                  clearFieldError("amount_per_member");
                  setAmountPerMember(v);
                }}
                placeholder="500,000"
              />
            </FormField>

            {memberCount > 0 && parseAmountInput(amountPerMember) > 0 && (
              <div className="rounded-xl bg-primary-light px-4 py-3 text-sm">
                <p className="text-text-muted">
                  هدف جمع‌آوری ({memberCount} عضو)
                </p>
                <p className="mt-1 font-semibold text-primary">
                  {totalTarget.toLocaleString("fa-IR")} تومان
                </p>
                {titlePreview && (
                  <p className="mt-2 text-xs text-text-muted">
                    عنوان: {titlePreview}
                  </p>
                )}
              </div>
            )}

            <FormField
              label="توضیحات (اختیاری)"
              fieldKey="description"
              error={getError("description")}
            >
              <textarea
                className={`${fieldInputClass(getError("description"))} min-h-20 py-3`}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </FormField>
          </>
        ) : (
          <>
            <FormField
              label="صندوق"
              fieldKey="fund"
              required
              error={getError("fund")}
            >
              <SegmentedFund
                value={fund}
                onChange={(v) => {
                  clearFieldError("fund");
                  setFund(v);
                }}
              />
            </FormField>

            <FormField
              label="نوع"
              fieldKey="scope_type"
              error={getError("scope_type")}
            >
              <select
                className={inputClass}
                value={scopeType}
                onChange={(e) =>
                  setScopeType(e.target.value as IncomeScopeType)
                }
              >
                <option value="ancillary">درآمد جانبی</option>
                <option value="user">شخص خاص</option>
              </select>
            </FormField>

            {scopeType === "user" && (
              <FormField
                label="خانوار"
                fieldKey="user_id"
                required
                error={getError("user_id")}
              >
                <select
                  className={inputClass}
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                >
                  <option value="">انتخاب</option>
                  {(households ?? [])
                    .filter((h) => h.isActive)
                    .map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.firstName} {h.lastName}
                      </option>
                    ))}
                </select>
              </FormField>
            )}

            <FormField
              label="عنوان"
              fieldKey="title"
              required
              error={getError("title")}
            >
              <input
                className={fieldInputClass(getError("title"))}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </FormField>

            <FormField
              label="مبلغ (تومان)"
              fieldKey="amount"
              required
              error={getError("amount")}
            >
              <AmountInput withPrefix value={amount} onChange={setAmount} />
            </FormField>

            <FormField
              label="تاریخ"
              fieldKey="date"
              required
              error={getError("date")}
            >
              <input
                className={fieldInputClass(getError("date"))}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="۱۴۰۴/۰۱/۰۱"
              />
            </FormField>

            <FormField label="توضیحات (اختیاری)" fieldKey="description">
              <textarea
                className={`${fieldInputClass()} min-h-20 py-3`}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </FormField>
          </>
        )}

        <FormErrorBanner message={formError} show={hasFieldErrors} />
        <SoftButton
          disabled={
            saving ||
            (mode === "capita"
              ? !canSaveCapita
              : !title.trim() || parseAmountInput(amount) < 1 || !date.trim())
          }
          onClick={submit}
        >
          <Save className="h-5 w-5" />
          {mode === "capita" ? "ثبت سرانه و مشاهده وضعیت" : "ذخیره"}
        </SoftButton>
      </div>
    </AppShell>
  );
}
