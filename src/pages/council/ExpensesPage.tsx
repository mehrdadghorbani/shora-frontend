import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Plus, Droplets, ShoppingBag } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { CompactFilterBar, FilterSheet } from '../../components/FilterSheet'
import { FundBadge } from '../../components/FundBadge'
import { SoftButton } from '../../components/SoftButton'
import { fetchExpenses } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { SkeletonListContent } from '../../components/skeleton'
import { formatTomanWithSuffix, fundLabels } from '../../utils/format'
import { ShamsiDate } from '../../components/ShamsiDate'
import { homeBackPath, parseFundParam } from '../../utils/fundParams'
import type { Fund } from '../../types'

const icons = [Droplets, ShoppingBag, Droplets]

const fundOptions = [
  { value: 'all', label: 'همه صندوق‌ها' },
  { value: 'place', label: 'محل' },
  { value: 'mosque', label: 'مسجد' },
]

export function ExpensesPage() {
  const [searchParams] = useSearchParams()
  const initialFund = parseFundParam(searchParams.get('fund'))

  const [fund, setFund] = useState<string>(initialFund)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [draftFund, setDraftFund] = useState(fund)

  const openSheet = () => {
    setDraftFund(fund)
    setSheetOpen(true)
  }

  const applyFilters = () => {
    setFund(draftFund)
    setSheetOpen(false)
  }

  const resetFilters = () => setDraftFund('all')

  const resetAll = () => {
    setFund('all')
    setDraftFund('all')
  }

  const queryParams = useMemo(() => {
    const p = new URLSearchParams()
    if (fund !== 'all') p.set('fund', fund)
    return p
  }, [fund])

  const { data, loading } = useFetch(
    () => fetchExpenses(queryParams).then((r) => r.data),
    [fund],
  )
  const filtered = data ?? []

  const activeCount = fund !== 'all' ? 1 : 0
  const activeFilters =
    fund !== 'all'
      ? [{ key: 'fund', label: fundLabels[fund], onRemove: () => setFund('all') }]
      : []

  const backTo = homeBackPath(searchParams.get('from'), 'council')
  const subtitle =
    fund === 'place' ? 'هزینه‌های صندوق محل' : fund === 'mosque' ? 'هزینه‌های صندوق مسجد' : 'لیست هزینه‌های شورا'

  return (
    <AppShell>
      <PageHeader
        title="هزینه‌ها"
        subtitle={subtitle}
        backTo={searchParams.get('from') === 'home' ? backTo : '/council'}
      />

      <div className="space-y-4 px-4 py-4 pb-4">
        <CompactFilterBar
          resultCount={filtered.length}
          resultLabel="هزینه"
          activeFilters={activeFilters}
          activeCount={activeCount}
          onOpenFilters={openSheet}
        />

        <Link to="/council/expenses/new">
          <SoftButton>
            <Plus className="h-5 w-5" />
            ثبت هزینه جدید
          </SoftButton>
        </Link>

        {loading ? (
          <SkeletonListContent variant="expense" count={4} />
        ) : (
          <>
            <div className="space-y-3">
              {filtered.map((item, i) => {
                const Icon = icons[i % icons.length]
                return (
                  <div key={item.id} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
                    <div className="flex gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-light">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="mt-1 text-lg font-semibold text-primary">{formatTomanWithSuffix(item.amount)}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs text-text-muted"><ShamsiDate value={item.date} /></span>
                          <div className="flex gap-2">
                            {item.category && (
                              <span className="rounded-full bg-primary-light px-2 py-0.5 text-xs text-primary">{item.category}</span>
                            )}
                            <FundBadge fund={item.fund as Fund} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {filtered.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-text-muted">هزینه‌ای ثبت نشده</p>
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
        title="فیلتر هزینه‌ها"
        groups={[
          { id: 'fund', label: 'صندوق', options: fundOptions, value: draftFund, onChange: setDraftFund },
        ]}
        onClose={() => setSheetOpen(false)}
        onReset={resetFilters}
        onApply={applyFilters}
      />
    </AppShell>
  )
}
