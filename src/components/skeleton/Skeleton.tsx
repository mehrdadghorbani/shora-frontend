type SkeletonProps = {
  className?: string
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`animate-pulse rounded-xl bg-border/70 ${className}`} aria-hidden />
}

export function SkeletonHomeHeader() {
  return (
    <div className="relative overflow-hidden bg-primary-light pb-6">
      <div className="relative px-4 pt-6">
        <div className="flex items-center gap-3">
          <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-10 rounded-xl" />
            <Skeleton className="h-10 w-10 rounded-xl" />
          </div>
        </div>
      </div>
      <svg className="absolute -bottom-px w-full" viewBox="0 0 400 30" preserveAspectRatio="none">
        <path d="M0,30 Q200,0 400,30 L400,30 L0,30 Z" fill="#F5F7FA" />
      </svg>
    </div>
  )
}

export function SkeletonPageHeader({ withBack = true }: { withBack?: boolean }) {
  return (
    <div className="flex items-start gap-3 bg-primary px-4 pb-6 pt-4 text-white">
      {withBack && <Skeleton className="h-10 w-10 shrink-0 rounded-xl bg-white/20" />}
      <div className="min-w-0 flex-1 space-y-2 pt-1">
        <Skeleton className="h-6 w-40 bg-white/25" />
        <Skeleton className="h-4 w-56 bg-white/20" />
      </div>
    </div>
  )
}

export function SkeletonFundCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-6 w-28" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-6 w-24" />
        </div>
        <div className="space-y-2 border-s border-border ps-3">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-6 w-24" />
        </div>
      </div>
    </div>
  )
}

export function SkeletonStatRowCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="grid grid-cols-3 gap-3 text-center">
        {[0, 1, 2].map((i) => (
          <div key={i} className={i === 1 ? 'border-x border-border px-2' : ''}>
            <Skeleton className="mx-auto h-3 w-14" />
            <Skeleton className="mx-auto mt-2 h-6 w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function SkeletonAnnouncementCard() {
  return (
    <div className="rounded-xl border border-border bg-surface p-3 shadow-sm">
      <div className="flex gap-3">
        <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4 max-w-[220px]" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </div>
  )
}

export function SkeletonFilterBar() {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3 py-2.5 shadow-sm">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-9 w-24 rounded-lg" />
    </div>
  )
}

export function SkeletonTransactionCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
        <div className="flex flex-col items-end gap-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-12 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function SkeletonIncomeCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex gap-3">
        <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-6 w-28" />
          <div className="flex items-center justify-between pt-1">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-12 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function SkeletonExpenseCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex gap-3">
        <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-6 w-28" />
          <div className="flex items-center justify-between pt-1">
            <Skeleton className="h-3 w-20" />
            <div className="flex gap-2">
              <Skeleton className="h-5 w-14 rounded-full" />
              <Skeleton className="h-5 w-12 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SkeletonPerformanceRow() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Skeleton className="h-10 rounded-lg" />
            <Skeleton className="h-10 rounded-lg" />
          </div>
        </div>
        <Skeleton className="h-6 w-14 rounded-full" />
      </div>
    </div>
  )
}

export function SkeletonHouseholdCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-4 w-40" />
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-24 rounded-xl" />
          <Skeleton className="h-9 w-24 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

export function SkeletonStatGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="rounded-xl border border-border bg-surface p-3 shadow-sm">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="mt-2 h-7 w-20" />
        </div>
      ))}
    </div>
  )
}

export function SkeletonFormFields({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-5">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>
      ))}
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  )
}

export function SkeletonReportCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <Skeleton className="mb-3 h-5 w-32" />
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex justify-between gap-4">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function SkeletonQuickTiles() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {[0, 1, 2, 3, 4].map((i) => (
        <Skeleton key={i} className={`min-h-[72px] rounded-2xl ${i === 4 ? 'col-span-2' : ''}`} />
      ))}
    </div>
  )
}

export function SkeletonPerformanceSummary() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="mt-3 h-px w-full" />
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Skeleton className="h-14 rounded-lg" />
        <Skeleton className="h-14 rounded-lg" />
      </div>
      <Skeleton className="mt-3 h-7 w-24 rounded-full" />
    </div>
  )
}

export function SkeletonDuePeriodCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <Skeleton className="h-4 w-40" />
      <div className="mt-3 space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex justify-between">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-24" />
          </div>
        ))}
      </div>
      <Skeleton className="mt-3 h-6 w-16 rounded-full" />
    </div>
  )
}

export function SkeletonAuthScreen() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background px-6">
      <Skeleton className="h-14 w-14 rounded-2xl" />
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-4 w-56" />
    </div>
  )
}

export function SkeletonHomeDashboard({ council = false }: { council?: boolean }) {
  return (
    <>
      <SkeletonHomeHeader />
      <div className="space-y-5 px-4 pt-3">
        {council && <Skeleton className="h-20 w-full rounded-2xl" />}
        <div className="space-y-3">
          <Skeleton className="h-4 w-28" />
          <SkeletonFundCard />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-4 w-28" />
          <SkeletonFundCard />
        </div>
        {!council && (
          <>
            <div className="space-y-3">
              <Skeleton className="h-4 w-24" />
              <SkeletonStatRowCard />
            </div>
            <Skeleton className="h-12 w-full rounded-xl" />
          </>
        )}
        {council ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-24" />
            <SkeletonQuickTiles />
          </div>
        ) : (
          <div className="space-y-3">
            <Skeleton className="h-4 w-28" />
            <SkeletonAnnouncementCard />
            <SkeletonAnnouncementCard />
          </div>
        )}
      </div>
    </>
  )
}

export function SkeletonListContent({
  variant = 'transaction',
  count = 4,
  withFilter = true,
}: {
  variant?: 'transaction' | 'income' | 'expense' | 'performance' | 'household' | 'announcement'
  count?: number
  withFilter?: boolean
}) {
  const Card = {
    transaction: SkeletonTransactionCard,
    income: SkeletonIncomeCard,
    expense: SkeletonExpenseCard,
    performance: SkeletonPerformanceRow,
    household: SkeletonHouseholdCard,
    announcement: SkeletonAnnouncementCard,
  }[variant]

  return (
    <div className="space-y-4">
      {withFilter && <SkeletonFilterBar />}
      <div className="space-y-3">
        {Array.from({ length: count }, (_, i) => (
          <Card key={i} />
        ))}
      </div>
    </div>
  )
}

export function SkeletonSettingsPage() {
  return (
    <>
      <SkeletonPageHeader />
      <div className="space-y-6 px-4 py-6">
        <Skeleton className="h-12 w-full rounded-xl" />
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <Skeleton className="mb-4 h-5 w-28" />
          <SkeletonFormFields rows={3} />
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <Skeleton className="mb-4 h-5 w-36" />
          <div className="space-y-3">
            {[0, 1].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export function SkeletonReportsPage() {
  return (
    <>
      <SkeletonPageHeader withBack={false} />
      <div className="space-y-4 px-4 py-4">
        <div className="flex gap-2">
          <Skeleton className="h-9 w-16 rounded-full" />
          <Skeleton className="h-9 w-16 rounded-full" />
        </div>
        <SkeletonReportCard />
        <SkeletonReportCard />
      </div>
    </>
  )
}

export function SkeletonMyPerformancePage() {
  return (
    <>
      <SkeletonPageHeader />
      <div className="space-y-4 px-4 py-4">
        <Skeleton className="h-10 w-full rounded-xl" />
        <SkeletonPerformanceSummary />
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <SkeletonDuePeriodCard key={i} />
          ))}
        </div>
      </div>
    </>
  )
}

export function SkeletonPerformanceDetailPage() {
  return (
    <>
      <SkeletonPageHeader />
      <div className="space-y-4 px-4 py-4">
        <SkeletonPerformanceSummary />
        <Skeleton className="h-5 w-32" />
        <div className="space-y-3">
          {[0, 1].map((i) => (
            <SkeletonDuePeriodCard key={i} />
          ))}
        </div>
        <Skeleton className="h-5 w-40" />
        <SkeletonListContent variant="transaction" count={2} withFilter={false} />
      </div>
    </>
  )
}
