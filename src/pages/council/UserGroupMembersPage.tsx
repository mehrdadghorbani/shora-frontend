import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save } from "lucide-react";
import { AppShell } from "../../components/AppShell";
import { PageHeader } from "../../components/PageHeader";
import { FormErrorBanner } from "../../components/FormErrorBanner";
import { FormField } from "../../components/FormField";
import { fieldInputClass } from "../../components/formFieldStyles";
import { SoftButton } from "../../components/SoftButton";
import {
  fetchHouseholds,
  fetchUserGroup,
  syncUserGroupMembers,
  type UserGroupMemberInput,
} from "../../api/data";
import { formatShamsiDate, toApiDateString } from "../../utils/jalali";
import { useFetch } from "../../hooks/useFetch";
import { useFormErrors } from "../../hooks/useFormErrors";
import { SkeletonListContent } from "../../components/skeleton";

function defaultActivityDate(joinedAt?: string): string {
  return formatShamsiDate(joinedAt) || "1404/01/01";
}

export function UserGroupMembersPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const groupId = Number(id);

  const { data: group, loading: groupLoading } = useFetch(
    () => fetchUserGroup(groupId),
    [id],
  );
  const { data: householdsData, loading: householdsLoading } = useFetch(
    () => fetchHouseholds().then((r) => r.data),
    [],
  );

  const households = householdsData ?? [];
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [activityDates, setActivityDates] = useState<Record<number, string>>(
    {},
  );
  const [saving, setSaving] = useState(false);
  const { formError, handleSubmitError } = useFormErrors();

  useEffect(() => {
    if (!group?.members) return;
    const ids = new Set<number>();
    const dates: Record<number, string> = {};
    for (const m of group.members) {
      ids.add(m.id);
      dates[m.id] =
        formatShamsiDate(m.groupActivityStartedAt) ||
        defaultActivityDate(m.joinedAt);
    }
    setSelected(ids);
    setActivityDates(dates);
  }, [group]);

  const toggle = (userId: number, joinedAt?: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
        setActivityDates((d) => {
          const copy = { ...d };
          delete copy[userId];
          return copy;
        });
      } else {
        next.add(userId);
        setActivityDates((d) => ({
          ...d,
          [userId]: d[userId] ?? defaultActivityDate(joinedAt),
        }));
      }
      return next;
    });
  };

  const setDate = (userId: number, value: string) => {
    setActivityDates((d) => ({ ...d, [userId]: value }));
  };

  const otherGroupName = (userId: number): string | null => {
    const h = households.find((x) => x.id === userId);
    const other = h?.groups?.find((g) => g.id !== groupId);
    return other?.name ?? null;
  };

  const save = async () => {
    const members: UserGroupMemberInput[] = [...selected].map((userId) => ({
      user_id: userId,
      activity_started_at: toApiDateString(
        activityDates[userId] ?? defaultActivityDate(),
      ),
    }));

    setSaving(true);
    try {
      await syncUserGroupMembers(groupId, members);
      navigate("/council/user-groups");
    } catch (e) {
      handleSubmitError(e, "ذخیره اعضا ناموفق بود.");
    } finally {
      setSaving(false);
    }
  };

  const loading = groupLoading || householdsLoading;

  if (!loading && !group) {
    return (
      <AppShell>
        <PageHeader title="اعضای گروه" backTo="/council/user-groups" />
        <p className="p-4 text-center text-text-muted">گروه یافت نشد</p>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <PageHeader
        title={group ? `اعضا: ${group.name}` : "اعضای گروه"}
        backTo="/council/user-groups"
      />

      <p className="px-4 pb-2 text-sm text-text-muted">
        برای هر عضو، تاریخ شروع فعالیت را جداگانه وارد کنید. محاسبه بدهی و
        پرداخت محل از دیرترین تاریخ بین عضویت و این تاریخ انجام می‌شود.
      </p>

      <FormErrorBanner message={formError} show />

      {loading ? (
        <SkeletonListContent variant="household" count={4} withFilter={false} />
      ) : (
        <div className="space-y-2 px-4 py-2">
          {households.map((h) => {
            const isSelected = selected.has(h.id);
            const elsewhere = otherGroupName(h.id);

            return (
              <div
                key={h.id}
                className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
              >
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggle(h.id, h.joinedAt)}
                    className="h-5 w-5 shrink-0 accent-primary"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {h.firstName} {h.lastName}
                    </p>
                    <p className="text-xs text-text-muted" dir="ltr">
                      {h.mobile}
                    </p>
                    {elsewhere && !isSelected && (
                      <p className="mt-1 text-xs text-warning-text">
                        در گروه «{elsewhere}» است — با انتخاب، از آن گروه خارج
                        می‌شود.
                      </p>
                    )}
                  </div>
                </label>

                {isSelected && (
                  <div className="mt-3 border-t border-border pt-3">
                    <FormField
                      label="تاریخ شروع فعالیت این عضو"
                      fieldKey={`member_${h.id}`}
                    >
                      <input
                        className={fieldInputClass()}
                        value={
                          activityDates[h.id] ?? defaultActivityDate(h.joinedAt)
                        }
                        onChange={(e) => setDate(h.id, e.target.value)}
                        placeholder="۱۴۰۴/۰۱/۰۱"
                      />
                    </FormField>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="px-4 pb-4 pt-2">
        <SoftButton disabled={saving || loading} onClick={save}>
          <Save className="h-5 w-5" />
          ذخیره اعضا ({selected.size})
        </SoftButton>
      </div>
    </AppShell>
  );
}
