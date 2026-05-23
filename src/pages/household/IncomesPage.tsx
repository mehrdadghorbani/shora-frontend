import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { CompactFilterBar, FilterSheet } from '../../components/FilterSheet'
import { FundBadge } from '../../components/FundBadge'
import { useAuth } from '../../context/AuthContext'
import { incomes } from '../../mock/data'
import { formatTomanWithSuffix, fundLabels } from '../../utils/format'
import { homeBackPath, parseFundParam } from '../../utils/fundParams'
import type { Fund } from '../../types'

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

  const filtered = useMemo(() => {
    return incomes.filter((i) => {
      if (scope === 'mine' && !i.userId) return false
      if (fund !== 'all' && i.fund !== fund) return false
      return true
    })
  }, [scope, fund])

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
        title="درآمدها"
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

        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-lg font-semibold text-primary">{formatTomanWithSuffix(item.amount)}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xs text-text-muted">{item.date}</span>
                  <div className="flex gap-1">
                    <FundBadge fund={item.fund as Fund} />
                    {item.userId && (
                      <span className="rounded-full bg-background px-2 py-0.5 text-xs text-text-muted">من</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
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
