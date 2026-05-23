import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface SoftButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'danger' | 'success'
  children: ReactNode
}

const variants = {
  primary: 'bg-primary text-white hover:bg-primary/90',
  outline: 'border border-border bg-surface text-text hover:bg-primary-light',
  danger: 'border border-danger bg-surface text-danger hover:bg-danger-bg',
  success: 'bg-success text-white hover:bg-success/90',
}

export function SoftButton({ variant = 'primary', className = '', children, ...props }: SoftButtonProps) {
  return (
    <button
      type="button"
      className={`flex h-[52px] min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-[17px] font-medium transition-colors disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
