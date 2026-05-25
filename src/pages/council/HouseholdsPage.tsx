import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, Plus, UserCheck, UserX } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { SoftButton } from '../../components/SoftButton'
import { fetchHouseholds, fetchPerformance } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'
import { ShamsiDate } from '../../components/ShamsiDate'
import { formatTomanWithSuffix } from '../../utils/format'
import type { HouseholdPerformance } from '../../types'

export function HouseholdsPage() {
  const { data: householdsData, loading: householdsLoading } = useFetch(
    () => fetchHouseholds().then((r) => r.data),
    [],
  )
  const households = householdsData ?? []
  const { data: performanceData, loading: perfLoading } = useFetch(
    () => fetchPerformance(new URLSearchParams()),
    [],
  )

  const perfByUserId = useMemo(() => {
    const map = new Map<number, HouseholdPerformance>()
    performanceData?.households.forEach((p) => map.set(p.user.id, p))
    return map
  }, [performanceData])

  const loading = householdsLoading || perfLoading

  return (
    <AppShell>
      <PageHeader
        title="خانوارها"
        backTo="/council"
        action={
          <Link to="/council/households/new" className="text-primary">
            <Plus className="h-6 w-6" />
          </Link>
        }
      />

      <div className="mb-3 px-4">
        <Link
          to="/council/performance"
          className="flex items-center justify-center gap-2 rounded-xl border border-primary bg-primary-light py-3 text-sm font-medium text-primary"
        >
          <BarChart3 className="h-4 w-4" />
          خلاصه عملکرد همه خانوارها
        </Link>
      </div>

      {loading ? (
        <SkeletonListContent variant="household" count={4} withFilter={false} />
      ) : (
        <div className="space-y-3 px-4 py-2">
          {households.map((h) => {
            const perf = perfByUserId.get(h.id)
            return (
              <div key={h.id} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{h.firstName} {h.lastName}</h3>
                    <p className="mt-1 text-sm text-text-muted" dir="ltr">{h.mobile}</p>
                    <p className="mt-1 text-xs text-text-muted">
                      عضویت: <ShamsiDate value={h.joinedAt} />
                      {h.groups?.[0] && (
                        <> · گروه: {h.groups[0].name}</>
                      )}
                    </p>
                    {h.activityStartAt && h.activityStartAt !== h.joinedAt && (
                      <p className="mt-0.5 text-xs text-text-muted">
                        شروع محاسبه: <ShamsiDate value={h.activityStartAt} />
                      </p>
                    )}
                    {perf && (
                      <p className="mt-2 text-xs text-text-muted">
                        بدهی:{' '}
                        <span className={perf.totalDebt > 0 ? 'text-danger' : 'text-primary'}>
                          {formatTomanWithSuffix(perf.totalDebt)}
                        </span>
                      </p>
                    )}
                  </div>
                  {h.isActive ? (
                    <UserCheck className="h-5 w-5 shrink-0 text-primary" />
                  ) : (
                    <UserX className="h-5 w-5 shrink-0 text-text-muted" />
                  )}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link
                    to={`/council/performance/${h.id}`}
                    className="flex min-h-10 items-center justify-center rounded-xl bg-primary-light text-sm font-medium text-primary"
                  >
                    خلاصه عملکرد
                  </Link>
                  <Link
                    to={`/council/households/${h.id}/edit`}
                    className="flex min-h-10 items-center justify-center rounded-xl border border-border text-sm"
                  >
                    ویرایش
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="px-4 pb-4 pt-2">
        <Link to="/council/households/new">
          <SoftButton>
            <Plus className="h-5 w-5" />
            افزودن خانوار
          </SoftButton>
        </Link>
      </div>
    </AppShell>
  )
}
