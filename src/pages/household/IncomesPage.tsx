import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, FileImage, Plus } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { CompactFilterBar, FilterSheet } from '../../components/FilterSheet'
import { FundBadge } from '../../components/FundBadge'
import { StatusBadge } from '../../components/StatusBadge'
import { SoftButton } from '../../components/SoftButton'
import { useAuth } from '../../context/AuthContext'
import { fetchCapitaIncomes, fetchIncomes } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'
import { formatTomanWithSuffix, fundLabels, statusLabels } from '../../utils/format'
import { ShamsiDate } from '../../components/ShamsiDate'
import { homeBackPath, parseFundParam } from '../../utils/fundParams'
import { incomeScopeLabels } from '../../utils/incomeScope'
import type { Fund, IncomeScopeType, PaymentStatus } from '../../types'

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

export function IncomesPage() {
  const { role } = useAuth()
  const [searchParams] = useSearchParams()
  const defaultScope = role === 'household' ? 'mine' : 'all'
  const initialFund = parseFundParam(searchParams.get('fund'))
  const initialStatus = searchParams.get('status') ?? 'all'

  const [view, setView] = useState<'cash' | 'capita'>(
    searchParams.get('view') === 'capita' ? 'capita' : 'cash',
  )
  const [scope, setScope] = useState(
    searchParams.get('scope') === 'mine' ? 'mine' : defaultScope,
  )
  const [fund, setFund] = useState<string>(initialFund)
  const [status, setStatus] = useState(initialStatus)
  const [sheetOpen, setSheetOpen] = useState(false)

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
    if (view === 'cash' && status !== 'all') p.set('status', status)
    return p
  }, [scope, fund, status, view])

  const capitaParams = useMemo(() => {
    const p = new URLSearchParams()
    if (fund !== 'all') p.set('fund', fund)
    return p
  }, [fund])

  const { data, loading } = useFetch(
    () =>
      view === 'capita'
        ? fetchCapitaIncomes(capitaParams).then((r) => r.data)
        : fetchIncomes(queryParams).then((r) => r.data),
    [scope, fund, status, view, capitaParams],
  )
  const filtered = data ?? []

  const activeCount = [
    scope !== defaultScope,
    fund !== 'all',
    view === 'cash' && status !== 'all',
  ].filter(Boolean).length

  const activeFilters = [
    scope !== defaultScope
      ? { key: 'scope', label: scopeOptions.find((o) => o.value === scope)?.label ?? '', onRemove: () => setScope(defaultScope) }
      : null,
    fund !== 'all'
      ? { key: 'fund', label: fundLabels[fund], onRemove: () => setFund('all') }
      : null,
    view === 'cash' && status !== 'all'
      ? { key: 'status', label: statusLabels[status], onRemove: () => setStatus('all') }
      : null,
  ].filter(Boolean) as { key: string; label: string; onRemove: () => void }[]

  const backTo = homeBackPath(searchParams.get('from'), role === 'council' ? 'council' : 'household')

  const pageTitle =
    view === 'capita'
      ? role === 'council'
        ? 'سرانه‌های گروه'
        : 'سرانه گروه من'
      : 'درآمد'

  return (
    <AppShell>
      <PageHeader
        title={pageTitle}
        backTo={searchParams.get('from') === 'home' ? backTo : undefined}
        action={
          role === 'council' ? (
            <div className="flex items-center gap-2">
              <Link to="/council/payments/new" className="text-primary" title="ثبت واریزی">
                <Plus className="h-6 w-6" />
              </Link>
            </div>
          ) : (
            <Link to="/payments/new" className="text-primary">
              <Plus className="h-6 w-6" />
            </Link>
          )
        }
      />

      <div className="space-y-4 px-4 py-4 pb-28">
        <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setView('cash')}
              className={`min-h-10 rounded-xl border px-2 text-sm font-medium ${
                view === 'cash'
                  ? 'border-primary bg-primary-light text-primary'
                  : 'border-border text-text-muted'
              }`}
            >
              درآمد
            </button>
            <button
              type="button"
              onClick={() => setView('capita')}
              className={`min-h-10 rounded-xl border px-2 text-sm font-medium ${
                view === 'capita'
                  ? 'border-primary bg-primary-light text-primary'
                  : 'border-border text-text-muted'
              }`}
            >
              سرانه گروه
            </button>
          </div>

        {view === 'cash' && (
          <p className="text-xs text-text-muted">
            {role === 'council'
              ? 'واریزی خانوارها و درآمدهای ثبت‌شده. سرانهٔ گروه در تب جداست.'
              : 'واریزی‌های شما و درآمدهای مرتبط. سرانه گروهتان را در تب «سرانه گروه» ببینید.'}
          </p>
        )}

        {view === 'capita' && role === 'household' && (
          <p className="text-xs text-text-muted">
            سرانه‌های ماهانه گروهی که عضو آن هستید. با لمس هر مورد وضعیت خود و دیگر اعضا را می‌بینید.
          </p>
        )}

        {view === 'capita' && role === 'council' && (
          <Link
            to="/council/incomes/new"
            className="flex min-h-11 items-center justify-center rounded-xl border border-primary bg-primary-light text-sm font-medium text-primary"
          >
            ثبت سرانه ماهانه جدید
          </Link>
        )}

        <CompactFilterBar
          resultCount={filtered.length}
          resultLabel={view === 'capita' ? 'سرانه' : 'مورد'}
          activeFilters={activeFilters}
          activeCount={activeCount}
          onOpenFilters={openSheet}
        />

        {loading ? (
          <SkeletonListContent variant="transaction" count={4} />
        ) : (
          <>
            <div className="space-y-3">
              {filtered.map((item) => {
                const detailLink =
                  item.sourceType === 'income' &&
                  (item.hasCollectionDetail || view === 'capita')
                    ? `/incomes/${item.id}`
                    : null
                const isPayment = item.sourceType === 'payment'

                const card = (
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      {scope === 'all' && isPayment && item.userName && (
                        <p className="font-semibold">{item.userName}</p>
                      )}
                      <h3 className={scope === 'all' && isPayment && item.userName ? 'mt-0.5 text-sm font-medium' : 'font-semibold'}>
                        {item.title}
                      </h3>
                      {item.collectionStats && item.sourceType === 'income' ? (
                        <p className="mt-2 text-lg font-semibold text-primary">
                          {formatTomanWithSuffix(item.collectionStats.totalCollected)}
                          <span className="text-sm font-normal text-text-muted">
                            {' '}
                            از {formatTomanWithSuffix(item.collectionStats.totalExpected)}
                          </span>
                        </p>
                      ) : (
                        <p className="mt-2 text-lg font-semibold text-primary">
                          {formatTomanWithSuffix(item.amount)}
                        </p>
                      )}
                      {item.sourceType === 'income' && view === 'capita' && (
                        <p className="mt-1 text-xs text-text-muted">
                          {item.periodLabel && `${item.periodLabel} · `}
                          {item.userGroupName}
                          {item.collectionStats && (
                            <> · {item.collectionStats.paidCount}/{item.collectionStats.memberCount ?? '—'} پرداخت</>
                          )}
                        </p>
                      )}
                      {item.sourceType === 'income' && view === 'cash' && item.scopeType && (
                        <p className="mt-1 text-xs text-text-muted">
                          {incomeScopeLabels[item.scopeType as IncomeScopeType]}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span className="text-xs text-text-muted">
                        <ShamsiDate value={item.date} />
                      </span>
                      <div className="flex flex-wrap justify-end gap-1">
                        {isPayment && item.paymentStatus && (
                          <StatusBadge status={item.paymentStatus as PaymentStatus} />
                        )}
                        <FundBadge fund={item.fund as Fund} />
                        {item.hasReceipt && (
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-background">
                            <FileImage className="h-4 w-4 text-text-muted" />
                          </span>
                        )}
                      </div>
                      {detailLink && <ChevronLeft className="h-5 w-5 text-text-muted" />}
                    </div>
                  </div>
                )

                return detailLink ? (
                  <Link
                    key={`${item.sourceType ?? 'income'}-${item.id}`}
                    to={detailLink}
                    className="block rounded-2xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-primary/40"
                  >
                    {card}
                  </Link>
                ) : (
                  <div
                    key={`${item.sourceType ?? 'income'}-${item.id}`}
                    className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
                  >
                    {card}
                  </div>
                )
              })}
            </div>

            {filtered.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-text-muted">موردی ثبت نشده</p>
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
        title="فیلتر"
        groups={[
          ...(view === 'cash' && role === 'council'
            ? [{ id: 'scope', label: 'محدوده', options: scopeOptions, value: draftScope, onChange: setDraftScope }]
            : []),
          { id: 'fund', label: 'صندوق', options: fundOptions, value: draftFund, onChange: setDraftFund },
          ...(view === 'cash'
            ? [{ id: 'status', label: 'وضعیت واریزی', options: statusOptions, value: draftStatus, onChange: setDraftStatus }]
            : []),
        ]}
        onClose={() => setSheetOpen(false)}
        onReset={resetFilters}
        onApply={applyFilters}
      />

      {(view === 'cash' || (view === 'capita' && role === 'household')) && (
        <div className="fixed bottom-20 left-0 right-0 mx-auto max-w-[556px] px-4">
          {role === 'council' ? (
            <div className="grid grid-cols-2 gap-2">
              <Link to="/council/payments/new">
                <SoftButton className="text-sm">ثبت واریزی</SoftButton>
              </Link>
              <Link to="/council/incomes/new">
                <SoftButton className="text-sm">ثبت درآمد/سرانه</SoftButton>
              </Link>
            </div>
          ) : view === 'cash' ? (
            <Link to="/payments/new">
              <SoftButton>
                <Plus className="h-5 w-5" />
                ثبت واریزی
              </SoftButton>
            </Link>
          ) : null}
        </div>
      )}
    </AppShell>
  )
}
