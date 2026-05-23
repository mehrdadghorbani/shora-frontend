import { Building2, Home } from 'lucide-react'
import type { Fund } from '../types'
import { fundLabels } from '../utils/format'

interface SegmentedFundProps {
  value: Fund | null
  onChange: (fund: Fund) => void
}

export function SegmentedFund({ value, onChange }: SegmentedFundProps) {
  const options: { fund: Fund; icon: typeof Home }[] = [
    { fund: 'place', icon: Home },
    { fund: 'mosque', icon: Building2 },
  ]

  return (
    <div className="grid grid-cols-2 gap-2 rounded-xl bg-background p-1">
      {options.map(({ fund, icon: Icon }) => (
        <button
          key={fund}
          type="button"
          onClick={() => onChange(fund)}
          className={`flex min-h-12 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors ${
            value === fund ? 'bg-primary text-white' : 'bg-surface text-text-muted'
          }`}
        >
          <Icon className="h-4 w-4" />
          {fundLabels[fund]}
        </button>
      ))}
    </div>
  )
}
