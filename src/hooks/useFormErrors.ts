import { useCallback, useState } from 'react'
import { ApiError } from '../api/client'
import {
  apiErrorsToFormErrors,
  fieldError,
  focusFirstInvalidField,
  type FormErrors,
} from '../utils/formErrors'

export interface UseFormErrorsOptions {
  /** Field keys in display order — first invalid field gets focus. */
  fieldOrder?: string[]
}

export function useFormErrors(options: UseFormErrorsOptions = {}) {
  const { fieldOrder } = options
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState<string | null>(null)

  const clearErrors = useCallback(() => {
    setFieldErrors({})
    setFormError(null)
  }, [])

  const clearFieldError = useCallback((key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }, [])

  const handleSubmitError = useCallback(
    (e: unknown, fallback = 'خطایی رخ داد.') => {
      if (e instanceof ApiError) {
        const nextFieldErrors = apiErrorsToFormErrors(e.errors)
        if (Object.keys(nextFieldErrors).length > 0) {
          setFieldErrors(nextFieldErrors)
          focusFirstInvalidField(nextFieldErrors, fieldOrder)
        }
        setFormError(e.message || fallback)
        return
      }
      setFormError(fallback)
    },
    [fieldOrder],
  )

  const getError = useCallback((key: string) => fieldError(fieldErrors, key), [fieldErrors])

  const hasFieldErrors = Object.keys(fieldErrors).length > 0

  return {
    fieldErrors,
    formError,
    hasFieldErrors,
    clearErrors,
    clearFieldError,
    handleSubmitError,
    getError,
  }
}
