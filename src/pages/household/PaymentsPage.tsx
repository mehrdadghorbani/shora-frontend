import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Plus, FileImage } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { CompactFilterBar, FilterSheet } from '../../components/FilterSheet'
import { StatusBadge } from '../../components/StatusBadge'
import { FundBadge } from '../../components/FundBadge'
import { SoftButton } from '../../components/SoftButton'
import { useAuth } from '../../context/AuthContext'
import { fetchPayments } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'
import { formatTomanWithSuffix, fundLabels, statusLabels } from '../../utils/format'
import { ShamsiDate } from '../../components/ShamsiDate'
import type { Fund, PaymentStatus } from '../../types'

const scopeOptions = [
  { value: 'all', label: 'همه' },
  { value: 'mine', label: 'فقط من' },
]

const fundOptions = [
  { value: 'all', label: 'همه صندوق‌ها' },
  { value: 'place', label: 'محل' },
  { value: 'mosque', label: 'مسجد' },
]

const statusOptions = [
  { value: 'all', label: 'همه وضعیت‌ها' },
  { value: 'pending', label: 'در انتظار' },
  { value: 'approved', label: 'تایید شده' },
  { value: 'rejected', label: 'رد شده' },
]

export function PaymentsPage() {
  const { role } = useAuth()
  const [searchParams] = useSearchParams()
  const defaultScope = role === 'household' ? 'mine' : 'all'

  const [scope, setScope] = useState(defaultScope)
  const [fund, setFund] = useState('all')
  const [status, setStatus] = useState(searchParams.get('status') ?? 'all')
  const [sheetOpen, setSheetOpen] = useState(false)

  // draft state while sheet is open
  const [draftScope, setDraftScope] = useState(scope)
  const [draftFund, setDraftFund] = useState(fund)
  const [draftStatus, setDraftStatus] = useState(status)

  const openSheet = () => {
    setDraftScope(scope)
    setDraftFund(fund)
    setDraftStatus(status)
    setSheetOpen(true)
  }

  const applyFilters = () => {
    setScope(draftScope)
    setFund(draftFund)
    setStatus(draftStatus)
    setSheetOpen(false)
  }

  const resetFilters = () => {
    setDraftScope(defaultScope)
    setDraftFund('all')
    setDraftStatus('all')
  }

  const resetAll = () => {
    setScope(defaultScope)
    setFund('all')
    setStatus('all')
    setDraftScope(defaultScope)
    setDraftFund('all')
    setDraftStatus('all')
  }

  const queryParams = useMemo(() => {
    const p = new URLSearchParams()
    if (scope === 'mine') p.set('scope', 'mine')
    if (fund !== 'all') p.set('fund', fund)
    if (status !== 'all') p.set('status', status)
    return p
  }, [scope, fund, status])

  const { data, loading } = useFetch(
    () => fetchPayments(queryParams).then((r) => r.data),
    [scope, fund, status],
  )
  const filtered = data ?? []

  const activeCount = [
    scope !== defaultScope,
    fund !== 'all',
    status !== 'all',
  ].filter(Boolean).length

  const activeFilters = [
    scope !== defaultScope
      ? { key: 'scope', label: scopeOptions.find((o) => o.value === scope)?.label ?? '', onRemove: () => setScope(defaultScope) }
      : null,
    fund !== 'all'
      ? { key: 'fund', label: fundLabels[fund], onRemove: () => setFund('all') }
      : null,
    status !== 'all'
      ? { key: 'status', label: statusLabels[status], onRemove: () => setStatus('all') }
      : null,
  ].filter(Boolean) as { key: string; label: string; onRemove: () => void }[]

  const backTo = role === 'council' ? '/council' : '/'

  return (
    <AppShell>
      <PageHeader
        title={role === 'council' ? 'همه واریزی‌ها' : 'واریزی‌ها'}
        backTo={backTo}
        action={
          <Link to={role === 'council' ? '/council/payments/new' : '/payments/new'} className="text-primary">
            <Plus className="h-6 w-6" />
          </Link>
        }
      />

      <div className="space-y-4 px-4 py-4 pb-28">
        <CompactFilterBar
          resultCount={filtered.length}
          resultLabel="واریزی"
          activeFilters={activeFilters}
          activeCount={activeCount}
          onOpenFilters={openSheet}
        />

        {loading ? (
          <SkeletonListContent variant="transaction" count={4} />
        ) : (
          <>
            <div className="space-y-3">
              {filtered.map((p) => (
                <div key={p.id} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {scope === 'all' && <p className="font-semibold">{p.userName}</p>}
                      <p className="mt-1 text-lg font-semibold text-primary">{formatTomanWithSuffix(p.amount)}</p>
                      <p className="mt-1 text-xs text-text-muted"><ShamsiDate value={p.date} /></p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <StatusBadge status={p.status as PaymentStatus} />
                      <FundBadge fund={p.fund as Fund} />
                      {p.hasReceipt && (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background">
                          <FileImage className="h-5 w-5 text-text-muted" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-text-muted">واریزی‌ای یافت نشد</p>
                {activeCount > 0 && (
                  <button type="button" onClick={resetAll} className="mt-3 text-sm text-primary">
                    پاک کردن فیلترها
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <FilterSheet
        open={sheetOpen}
        title="فیلتر واریزی‌ها"
        groups={[
          { id: 'scope', label: 'محدوده', options: scopeOptions, value: draftScope, onChange: setDraftScope },
          { id: 'fund', label: 'صندوق', options: fundOptions, value: draftFund, onChange: setDraftFund },
          { id: 'status', label: 'وضعیت', options: statusOptions, value: draftStatus, onChange: setDraftStatus },
        ]}
        onClose={() => setSheetOpen(false)}
        onReset={resetFilters}
        onApply={applyFilters}
      />

      <div className="fixed bottom-20 left-0 right-0 mx-auto max-w-[556px] px-4">
        <Link to={role === 'council' ? '/council/payments/new' : '/payments/new'}>
          <SoftButton>
            <Plus className="h-5 w-5" />
            {role === 'council' ? 'ثبت واریزی برای خانوار' : 'ثبت واریزی جدید'}
          </SoftButton>
        </Link>
      </div>
    </AppShell>
  )
}
