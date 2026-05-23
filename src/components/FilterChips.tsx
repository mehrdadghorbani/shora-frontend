interface FilterChipsProps {
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}

export function FilterChips({ options, value, onChange }: FilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`min-h-10 rounded-full px-4 text-sm font-medium transition-colors ${
            value === opt.value
              ? 'bg-primary text-white'
              : 'border border-border bg-surface text-text'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
