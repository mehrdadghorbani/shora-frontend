import { statusLabels } from '../utils/format'

type BadgeStatus = 'pending' | 'approved' | 'rejected' | 'unpaid' | 'partial' | 'paid'

const styles: Record<BadgeStatus, string> = {
  pending: 'bg-warning-bg text-warning-text',
  approved: 'bg-success-bg text-green-700',
  rejected: 'bg-danger-bg text-red-600',
  unpaid: 'bg-danger-bg text-red-600',
  partial: 'bg-warning-bg text-warning-text',
  paid: 'bg-success-bg text-green-700',
}

export function StatusBadge({ status }: { status: BadgeStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}>
      {statusLabels[status]}
    </span>
  )
}
