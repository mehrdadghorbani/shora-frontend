import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, CalendarDays, Search, Settings } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FilterChips } from '../../components/FilterChips'
import { PerformanceListRow } from '../../components/PerformanceListRow'
import { fetchPerformance, fetchSettings } from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { Skeleton, SkeletonListContent, SkeletonStatGrid } from '../../components/skeleton'
import { formatTomanWithSuffix } from '../../utils/format'
import { inputClass } from '../../components/formFieldStyles'
import {
  buildMonthKey,
  currentJalaliMonthKey,
  formatMonthPeriodLabel,
  jalaliMonthLabel,
  parseMonthKey,
} from '../../utils/jalali'
import { isMonthlyPerformanceStats } from '../../types'

const JALALI_MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)

function yearOptions(centerYear: number): number[] {
  const years: number[] = []
  for (let y = centerYear - 2; y <= centerYear + 1; y += 1) {
    years.push(y)
  }
  return years
}

export function PerformancePage() {
  const defaultPeriod = currentJalaliMonthKey()
  const defaultParsed = parseMonthKey(defaultPeriod)

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [periodYear, setPeriodYear] = useState(defaultParsed.year)
  const [periodMonth, setPeriodMonth] = useState(defaultParsed.month)

  const periodKey = buildMonthKey(periodYear, periodMonth)
  const years = yearOptions(periodYear)

  const queryParams = useMemo(() => {
    const p = new URLSearchParams()
    p.set('year', String(periodYear))
    p.set('month', String(periodMonth))
    if (search) p.set('search', search)
    if (filter !== 'all') p.set('filter', filter)
    return p
  }, [periodYear, periodMonth, search, filter])

  const { data, loading } = useFetch(() => fetchPerformance(queryParams), [periodYear, periodMonth, search, filter])
  const { data: settings } = useFetch(fetchSettings, [])

  const isMonthly = data?.mode === 'monthly'
  const stats = data?.stats
  const filtered = data?.households ?? []
  const monthlyDef = settings?.dueDefinitions.find((d) => d.type === 'monthly')

  return (
    <AppShell>
      <PageHeader
        title="خلاصه عملکرد خانوارها"
        subtitle={isMonthly ? `وضعیت پرداخت — ${formatMonthPeriodLabel(periodKey)}` : 'سیستم مالی صندوق محل'}
        backTo="/council"
        action={
          <Link to="/council/settings" className="text-primary" aria-label="تنظیمات">
            <Settings className="h-5 w-5" />
          </Link>
        }
      />

      <div className="space-y-4 px-4 py-4">
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium">
            <CalendarDays className="h-4 w-4 text-primary" />
            فیلتر ماه و سال
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs text-text-muted">
              سال
              <select
                className={`${inputClass} mt-1`}
                value={periodYear}
                onChange={(e) => setPeriodYear(parseInt(e.target.value, 10))}
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-text-muted">
              ماه
              <select
                className={`${inputClass} mt-1`}
                value={periodMonth}
                onChange={(e) => setPeriodMonth(parseInt(e.target.value, 10))}
              >
                {JALALI_MONTHS.map((m) => (
                  <option key={m} value={m}>
                    {jalaliMonthLabel(m)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="space-y-2 rounded-2xl border border-primary/20 bg-primary-light p-4 text-sm">
          <div className="flex items-center gap-2 font-medium text-primary">
            <BarChart3 className="h-4 w-4" />
            قوانین محاسبه
          </div>
          <ul className="space-y-1.5 text-text-muted">
            <li>• فقط <strong className="text-text">صندوق محل</strong> — مسجد در این سیستم نیست</li>
            <li>• مبلغ ماهانه <strong className="text-text">{formatTomanWithSuffix(monthlyDef?.amount ?? settings?.monthlyAmount ?? 0)}</strong> برای همه (ثابت)</li>
            <li>• خانوار تازه‌عضو: ماه‌های قبل از <strong className="text-text">تاریخ عضویت</strong> در لیست نیست</li>
          </ul>
        </div>

        {loading || !stats ? (
          <>
            <SkeletonStatGrid />
            <Skeleton className="mt-4 h-10 w-full rounded-xl" />
            <SkeletonListContent variant="performance" count={4} withFilter={false} />
          </>
        ) : isMonthly && isMonthlyPerformanceStats(stats) ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
                <p className="text-xs text-text-muted">پرداخت کرده</p>
                <p className="mt-1 text-xl font-semibold text-primary">{stats.paidCount}</p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
                <p className="text-xs text-text-muted">پرداخت نکرده</p>
                <p className="mt-1 text-xl font-semibold text-danger">{stats.unpaidCount}</p>
              </div>
              {stats.partialCount > 0 && (
                <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
                  <p className="text-xs text-text-muted">پرداخت ناقص</p>
                  <p className="mt-1 text-xl font-semibold text-warning-text">{stats.partialCount}</p>
                </div>
              )}
              <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
                <p className="text-xs text-text-muted">مبلغ ماهانه</p>
                <p className="mt-1 text-sm font-semibold">{formatTomanWithSuffix(stats.monthlyAmount)}</p>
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
                { value: 'paid', label: 'پرداخت کرده' },
                { value: 'unpaid', label: 'پرداخت نکرده' },
              ]}
              value={filter}
              onChange={setFilter}
            />

            <div className="space-y-3">
              {filtered.map((item) => (
                <PerformanceListRow key={item.user.id} data={item} monthly />
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="py-8 text-center text-text-muted">خانواری یافت نشد</p>
            )}
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
                <p className="text-xs text-text-muted">تعداد خانوار</p>
                <p className="mt-1 text-xl font-semibold">{'householdCount' in stats ? stats.householdCount : 0}</p>
              </div>
            </div>
            <p className="py-8 text-center text-text-muted">داده‌ای برای نمایش نیست</p>
          </>
        )}
      </div>
    </AppShell>
  )
}
