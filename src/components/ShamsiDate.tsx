import { formatShamsiDate } from '../utils/jalali'

export function ShamsiDate({ value }: { value?: string | null }) {
  const text = formatShamsiDate(value)
  if (!text) return null
  return <>{text}</>
}
