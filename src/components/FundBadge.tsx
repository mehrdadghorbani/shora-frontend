import { fundLabels } from '../utils/format'
import type { Fund } from '../types'

export function FundBadge({ fund }: { fund: Fund }) {
  return (
    <span className="inline-flex rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary">
      {fundLabels[fund]}
    </span>
  )
}
