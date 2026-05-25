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
