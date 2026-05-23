import type { ReactNode } from 'react'

export function FormField({
  label,
  required,
  children,
  hint,
}: {
  label: string
  required?: boolean
  children: ReactNode
  hint?: string
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text">
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-text-muted">{hint}</p>}
    </div>
  )
}

export const inputClass =
  'w-full min-h-12 rounded-xl border border-border bg-surface px-4 text-sm outline-none focus:border-primary'
