export type FormErrors = Record<string, string>

export function apiErrorsToFormErrors(errors?: Record<string, string[]>): FormErrors {
  if (!errors) return {}

  const result: FormErrors = {}
  for (const [key, messages] of Object.entries(errors)) {
    if (messages?.[0]) {
      result[key] = messages[0]
    }
  }
  return result
}

export function fieldError(errors: FormErrors, key: string): string | undefined {
  return errors[key]
}

const FOCUSABLE_SELECTOR = 'input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])'

/** DOM order for focusing the first field that has a validation error. */
export function focusFirstInvalidField(errors: FormErrors, fieldOrder?: string[]): void {
  const keysWithErrors = Object.keys(errors)
  if (keysWithErrors.length === 0) return

  const ordered = fieldOrder
    ? [
        ...fieldOrder.filter((k) => errors[k]),
        ...keysWithErrors.filter((k) => !fieldOrder.includes(k)),
      ]
    : keysWithErrors

  const firstKey = ordered[0]
  if (!firstKey) return

  window.requestAnimationFrame(() => {
    const container = document.querySelector<HTMLElement>(`[data-field="${CSS.escape(firstKey)}"]`)
    if (!container) return

    const focusable =
      container.matches(FOCUSABLE_SELECTOR)
        ? container
        : container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)

    const target = focusable ?? container
    target.focus({ preventScroll: false })
    target.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}
