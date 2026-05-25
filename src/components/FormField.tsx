import type { ReactNode } from 'react'

export function FormField({
  label,
  required,
  children,
  hint,
  error,
  fieldKey,
}: {
  label: string
  required?: boolean
  children: ReactNode
  hint?: string
  error?: string
  /** Matches API validation attribute name; used to focus first invalid field. */
  fieldKey?: string
}) {
  return (
    <div className="space-y-2" {...(fieldKey ? { 'data-field': fieldKey } : {})}>
      <label className="block text-sm font-medium text-text">
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-muted">{hint}</p>
      ) : null}
    </div>
  )
}

export const inputClass =
  'w-full min-h-12 rounded-xl border border-border bg-surface px-4 text-sm outline-none focus:border-primary'

export function fieldInputClass(error?: string) {
  return error ? `${inputClass} border-danger focus:border-danger` : inputClass
}

