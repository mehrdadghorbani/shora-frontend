import type { InputHTMLAttributes } from 'react'
import { fieldInputClass } from './formFieldStyles'
import { formatAmountInput } from '../utils/format'

interface AmountInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'> {
  value: string
  onChange: (value: string) => void
  withPrefix?: boolean
  error?: boolean
}

export function AmountInput({
  value,
  onChange,
  withPrefix = false,
  error = false,
  className,
  placeholder = '0',
  dir = 'ltr',
  ...rest
}: AmountInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(formatAmountInput(e.target.value))
  }

  const input = (
    <input
      {...rest}
      type="text"
      inputMode="numeric"
      dir={dir}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      className={
        withPrefix
          ? 'min-h-12 flex-1 px-4 text-sm outline-none'
          : (className ?? fieldInputClass(error ? ' ' : undefined))
      }
    />
  )

  if (!withPrefix) return input

  const wrapperClass = `flex overflow-hidden rounded-xl border ${error ? 'border-danger' : 'border-border'}`

  return (
    <div className={wrapperClass}>
      <span className="flex items-center border-e border-border bg-background px-3 text-sm text-text-muted">
        تومان
      </span>
      {input}
    </div>
  )
}

