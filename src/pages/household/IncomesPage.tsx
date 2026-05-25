import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, Plus } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { CompactFilterBar, FilterSheet } from '../../components/FilterSheet'
import { FundBadge } from '../../components/FundBadge'
import { useAuth } from '../../context/AuthContext'
import { fetchIncomes } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'
import { formatTomanWithSuffix, fundLabels } from '../../utils/format'
import { ShamsiDate } from '../../components/ShamsiDate'
import { homeBackPath, parseFundParam } from '../../utils/fundParams'
import { incomeScopeLabels } from '../../utils/incomeScope'
import type { Fund, IncomeScopeType } from '../../types'

const scopeOptions = [
  { value: 'all', label: 'همه' },
  { value: 'mine', label: 'فقط من' },
]

const fundOptions = [
  { value: 'all', label: 'همه صندوق‌ها' },
  { value: 'place', label: 'محل' },
  { value: 'mosque', label: 'مسجد' },
]

export function IncomesPage() {
  const { role } = useAuth()
  const [searchParams] = useSearchParams()
  const defaultScope = 'all'
  const initialFund = parseFundParam(searchParams.get('fund'))

  const [scope, setScope] = useState(defaultScope)
  const [fund, setFund] = useState<string>(initialFund)
  const [sheetOpen, setSheetOpen] = useState(false)

  const [draftScope, setDraftScope] = useState(scope)
  const [draftFund, setDraftFund] = useState(fund)

  const openSheet = () => {
    setDraftScope(scope)
    setDraftFund(fund)
    setSheetOpen(true)
  }

  const applyFilters = () => {
    setScope(draftScope)
    setFund(draftFund)
    setSheetOpen(false)
  }

  const resetFilters = () => {
    setDraftScope(defaultScope)
    setDraftFund('all')
  }

  const resetAll = () => {
    setScope(defaultScope)
    setFund('all')
    setDraftScope(defaultScope)
    setDraftFund('all')
  }

  const queryParams = useMemo(() => {
    const p = new URLSearchParams()
    if (scope === 'mine') p.set('scope', 'mine')
    if (fund !== 'all') p.set('fund', fund)
    return p
  }, [scope, fund])

  const { data, loading } = useFetch(
    () => fetchIncomes(queryParams).then((r) => r.data),
    [scope, fund],
  )
  const filtered = data ?? []

  const activeCount = [scope !== defaultScope, fund !== 'all'].filter(Boolean).length

  const activeFilters = [
    scope !== defaultScope
      ? { key: 'scope', label: 'فقط من', onRemove: () => setScope(defaultScope) }
      : null,
    fund !== 'all'
      ? { key: 'fund', label: fundLabels[fund], onRemove: () => setFund('all') }
      : null,
  ].filter(Boolean) as { key: string; label: string; onRemove: () => void }[]

  const backTo = homeBackPath(searchParams.get('from'), role === 'council' ? 'council' : 'household')

  return (
    <AppShell>
      <PageHeader
        title="درآمد و واریزی"
        backTo={searchParams.get('from') === 'home' ? backTo : undefined}
        action={
          role === 'council' ? (
            <Link to="/council/incomes/new" className="text-primary">
              <Plus className="h-6 w-6" />
            </Link>
          ) : undefined
        }
      />

      <div className="space-y-4 px-4 py-4">
        <CompactFilterBar
          resultCount={filtered.length}
          resultLabel="درآمد"
          activeFilters={activeFilters}
          activeCount={activeCount}
          onOpenFilters={openSheet}
        />

        {loading ? (
          <SkeletonListContent variant="income" count={4} />
        ) : (
          <>
            <div className="space-y-3">
              {filtered.map((item) => {
                const detailLink =
                  role === 'council' &&
                  item.sourceType === 'income' &&
                  item.hasCollectionDetail
                    ? `/council/incomes/${item.id}`
                    : null
                const card = (
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold">{item.title}</h3>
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
                      {item.sourceType === 'income' && (
                        <p className="mt-1 text-xs text-text-muted">
                          {item.periodLabel && `${item.periodLabel} · `}
                          {item.userGroupName ?? (item.scopeType ? incomeScopeLabels[item.scopeType as IncomeScopeType] : '')}
                          {item.collectionStats && (
                            <> · {item.collectionStats.paidCount}/{item.collectionStats.memberCount ?? '—'} پرداخت</>
                          )}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-xs text-text-muted">
                        <ShamsiDate value={item.date} />
                      </span>
                      <div className="flex flex-wrap justify-end gap-1">
                        <FundBadge fund={item.fund as Fund} />
                        {item.sourceType === 'payment' ? (
                          <span className="rounded-full bg-primary-light px-2 py-0.5 text-xs text-primary">
                            واریزی
                          </span>
                        ) : (
                          <span className="rounded-full bg-background px-2 py-0.5 text-xs text-text-muted">
                            ثبت درآمد
                          </span>
                        )}
                        {item.isGroupCapita && (
                          <span className="rounded-full bg-primary-light px-2 py-0.5 text-xs text-primary">
                            سرانه گروه
                          </span>
                        )}
                        {item.hasCollectionDetail && !item.isGroupCapita && (
                          <span className="rounded-full bg-primary-light px-2 py-0.5 text-xs text-primary">
                            پیگیری واریز
                          </span>
                        )}
                        {item.userId && scope === 'all' && item.userName && (
                          <span className="rounded-full bg-background px-2 py-0.5 text-xs text-text-muted">
                            {item.userName}
                          </span>
                        )}
                        {item.userId && scope === 'mine' && (
                          <span className="rounded-full bg-background px-2 py-0.5 text-xs text-text-muted">
                            من
                          </span>
                        )}
                      </div>
                      {detailLink && (
                        <ChevronLeft className="h-5 w-5 text-text-muted" />
                      )}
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
                <p className="text-text-muted">درآمدی ثبت نشده</p>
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
        title="فیلتر درآمدها"
        groups={[
          { id: 'scope', label: 'محدوده', options: scopeOptions, value: draftScope, onChange: setDraftScope },
          { id: 'fund', label: 'صندوق', options: fundOptions, value: draftFund, onChange: setDraftFund },
        ]}
        onClose={() => setSheetOpen(false)}
        onReset={resetFilters}
        onApply={applyFilters}
      />
    </AppShell>
  )
}
