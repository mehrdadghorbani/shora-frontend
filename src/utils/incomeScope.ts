import type { IncomeScopeType } from '../types'

export const incomeScopeLabels: Record<IncomeScopeType, string> = {
  ancillary: 'درآمد جانبی',
  user: 'شخص خاص',
  all_households: 'همه خانوارهای محل',
  group: 'گروه خاص',
}

export const incomeMemberStatusLabels = {
  paid: 'واریز شده',
  partial: 'واریز ناقص',
  unpaid: 'واریز نشده',
} as const
