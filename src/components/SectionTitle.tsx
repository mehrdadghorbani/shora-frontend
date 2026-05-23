import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'

interface SectionTitleProps {
  icon: LucideIcon
  title: string
  action?: { label: string; to?: string; onClick?: () => void }
}

export function SectionTitle({ icon: Icon, title, action }: SectionTitleProps) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <div className="flex items-center gap-2 text-[15px] font-medium text-text-muted">
        <Icon className="h-4 w-4 text-primary" />
        {title}
      </div>
      {action?.to ? (
        <Link to={action.to} className="text-sm text-primary">
          {action.label}
        </Link>
      ) : action ? (
        <button type="button" onClick={action.onClick} className="text-sm text-primary">
          {action.label}
        </button>
      ) : null}
    </div>
  )
}
