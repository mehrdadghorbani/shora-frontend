import { Link } from 'react-router-dom'
import { Plus, UsersRound } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { SoftButton } from '../../components/SoftButton'
import { fetchUserGroups } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'

export function UserGroupsPage() {
  const { data, loading } = useFetch(() => fetchUserGroups().then((r) => r.data), [])

  const groups = data ?? []

  return (
    <AppShell>
      <PageHeader
        title="گروه‌های کاربران"
        backTo="/council"
        action={
          <Link to="/council/user-groups/new" className="text-primary">
            <Plus className="h-6 w-6" />
          </Link>
        }
      />

      <p className="px-4 pb-2 text-sm text-text-muted">
        برای هر عضو در گروه، تاریخ شروع فعالیت جداگانه تعیین می‌شود. بدهی و پرداخت محل
        از دیرترین تاریخ عضویت یا شروع فعالیت همان عضو در گروه محاسبه می‌شود.
      </p>

      {loading ? (
        <SkeletonListContent variant="household" count={3} withFilter={false} />
      ) : groups.length === 0 ? (
        <p className="p-4 text-center text-text-muted">هنوز گروهی تعریف نشده است.</p>
      ) : (
        <div className="space-y-3 px-4 py-2">
          {groups.map((g) => (
            <div key={g.id} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                  <UsersRound className="h-5 w-5 text-primary" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{g.name}</h3>
                  <p className="mt-1 text-xs text-text-muted">
                    {g.memberCount ?? 0} عضو
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link
                  to={`/council/user-groups/${g.id}/members`}
                  className="flex min-h-10 items-center justify-center rounded-xl bg-primary-light text-sm font-medium text-primary"
                >
                  اعضا
                </Link>
                <Link
                  to={`/council/user-groups/${g.id}/edit`}
                  className="flex min-h-10 items-center justify-center rounded-xl border border-border text-sm"
                >
                  ویرایش
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="px-4 pb-4 pt-2">
        <Link to="/council/user-groups/new">
          <SoftButton>
            <Plus className="h-5 w-5" />
            افزودن گروه
          </SoftButton>
        </Link>
      </div>
    </AppShell>
  )
}
