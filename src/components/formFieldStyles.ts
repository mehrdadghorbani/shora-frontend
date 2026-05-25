export const inputClass =
  'w-full min-h-12 rounded-xl border border-border bg-surface px-4 text-sm outline-none focus:border-primary'

export function fieldInputClass(error?: string) {
  return error ? `${inputClass} border-danger focus:border-danger` : inputClass
}
