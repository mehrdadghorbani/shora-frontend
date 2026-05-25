import { Navigate, useSearchParams } from 'react-router-dom'

/** @deprecated Use /incomes — merged with درآمد list */
export function PaymentsPage() {
  const [searchParams] = useSearchParams()
  const q = searchParams.toString()
  return <Navigate to={q ? `/incomes?${q}` : '/incomes'} replace />
}
