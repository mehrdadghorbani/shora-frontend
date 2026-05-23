import { Link } from 'react-router-dom'
import { BarChart3, Plus, UserCheck, UserX } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { SoftButton } from '../../components/SoftButton'
import { getPerformance, households } from '../../mock/data'
import { formatTomanWithSuffix } from '../../utils/format'

export function HouseholdsPage() {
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

      <div className="space-y-3 px-4 py-2">
        {households.map((h) => {
          const perf = getPerformance(h.id)
          return (
            <div key={h.id} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{h.firstName} {h.lastName}</h3>
                  <p className="mt-1 text-sm text-text-muted" dir="ltr">{h.mobile}</p>
                  <p className="mt-1 text-xs text-text-muted">عضویت: {h.joinedAt}</p>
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
