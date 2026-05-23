import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, Search, Settings } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FilterChips } from '../../components/FilterChips'
import { PerformanceListRow } from '../../components/PerformanceListRow'
import { dueDefinitions, performanceList, settings } from '../../mock/data'
import { computeVillageStats } from '../../utils/performance'
import { formatTomanWithSuffix } from '../../utils/format'
import { inputClass } from '../../components/FormField'

export function PerformancePage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const stats = useMemo(() => computeVillageStats(performanceList), [])

  const filtered = useMemo(() => {
    return performanceList.filter((item) => {
      const name = `${item.user.firstName} ${item.user.lastName}`
      const matchesSearch = !search || name.includes(search) || item.user.mobile.includes(search)
      const matchesFilter =
        filter === 'all' ||
        (filter === 'debt' && item.totalDebt > 0) ||
        (filter === 'clear' && item.totalDebt === 0)
      return matchesSearch && matchesFilter
    })
  }, [search, filter])

  const monthlyDef = dueDefinitions.find((d) => d.type === 'monthly')

  return (
    <AppShell>
      <PageHeader
        title="خلاصه عملکرد خانوارها"
        subtitle="سیستم مالی صندوق محل"
        backTo="/council"
        action={
          <Link to="/council/settings" className="text-primary" aria-label="تنظیمات">
            <Settings className="h-5 w-5" />
          </Link>
        }
      />

      <div className="space-y-4 px-4 py-4">
        {/* قوانین سیستم */}
        <div className="space-y-2 rounded-2xl border border-primary/20 bg-primary-light p-4 text-sm">
          <div className="flex items-center gap-2 font-medium text-primary">
            <BarChart3 className="h-4 w-4" />
            قوانین محاسبه
          </div>
          <ul className="space-y-1.5 text-text-muted">
            <li>• فقط <strong className="text-text">صندوق محل</strong> — مسجد در این سیستم نیست</li>
            <li>• مبلغ ماهانه <strong className="text-text">{formatTomanWithSuffix(monthlyDef?.amount ?? settings.monthlyAmount)}</strong> برای همه (ثابت)</li>
            <li>• پرداخت‌های سالانه / یک‌باره جداگانه تعریف می‌شوند</li>
            <li>• خانوار تازه‌عضو: بدهی فقط از <strong className="text-text">تاریخ عضویت</strong> به بعد</li>
          </ul>
        </div>

        {/* آمار کلی روستا */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
            <p className="text-xs text-text-muted">تعداد خانوار</p>
            <p className="mt-1 text-xl font-semibold">{stats.householdCount}</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
            <p className="text-xs text-text-muted">بدهکار</p>
            <p className="mt-1 text-xl font-semibold text-danger">{stats.debtorCount}</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
            <p className="text-xs text-text-muted">جمع پرداختی‌ها</p>
            <p className="mt-1 text-sm font-semibold text-primary">{formatTomanWithSuffix(stats.totalPaid)}</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
            <p className="text-xs text-text-muted">جمع بدهکاری‌ها</p>
            <p className="mt-1 text-sm font-semibold text-danger">{formatTomanWithSuffix(stats.totalDebt)}</p>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            className={`${inputClass} ps-10`}
            placeholder="جستجو نام یا موبایل"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <FilterChips
          options={[
            { value: 'all', label: 'همه' },
            { value: 'debt', label: 'بدهکار' },
            { value: 'clear', label: 'بی‌بدهکار' },
          ]}
          value={filter}
          onChange={setFilter}
        />

        {/* سرستون لیست */}
        <div className="hidden grid-cols-4 gap-2 px-1 text-[11px] font-medium text-text-muted sm:grid">
          <span className="col-span-2">خانوار</span>
          <span className="text-center">جمع پرداختی</span>
          <span className="text-center">جمع بدهکاری</span>
        </div>

        <div className="space-y-3">
          {filtered.map((item) => (
            <PerformanceListRow key={item.user.id} data={item} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-8 text-center text-text-muted">خانواری یافت نشد</p>
        )}
      </div>
    </AppShell>
  )
}
