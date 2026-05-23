import { X } from "lucide-react";
import { FilterChips } from "./FilterChips";
import { SoftButton } from "./SoftButton";

export interface FilterGroup {
  id: string;
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

interface FilterSheetProps {
  open: boolean;
  title?: string;
  groups: FilterGroup[];
  onClose: () => void;
  onReset: () => void;
  onApply: () => void;
}

export function FilterSheet({
  open,
  title = "فیلترها",
  groups,
  onClose,
  onReset,
  onApply,
}: FilterSheetProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-end justify-center">
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="بستن"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[556px] rounded-t-2xl bg-surface px-4 pb-6 pt-3 shadow-lg">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-text-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-5 overflow-y-auto">
          {groups.map((group) => (
            <div key={group.id}>
              <p className="mb-2 text-sm font-medium text-text-muted">
                {group.label}
              </p>
              <FilterChips
                options={group.options}
                value={group.value}
                onChange={group.onChange}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <SoftButton
            variant="outline"
            className="!h-11 !text-sm"
            onClick={onReset}
          >
            پاک کردن
          </SoftButton>
          <SoftButton className="!h-11 !text-sm" onClick={onApply}>
            اعمال فیلتر
          </SoftButton>
        </div>
      </div>
    </div>
  );
}

interface ActiveFilterTag {
  key: string;
  label: string;
  onRemove: () => void;
}

export function CompactFilterBar({
  resultCount,
  resultLabel = 'مورد',
  activeFilters,
  onOpenFilters,
  activeCount,
}: {
  resultCount: number
  resultLabel?: string
  activeFilters: ActiveFilterTag[]
  onOpenFilters: () => void
  activeCount: number
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenFilters}
          className="relative flex shrink-0 items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium shadow-sm"
        >
          <svg
            className="h-4 w-4 text-primary"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
          </svg>
          فیلتر
          {activeCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] text-white">
              {activeCount}
            </span>
          )}
        </button>
        <p className="text-sm text-text-muted">{resultCount} {resultLabel}</p>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {activeFilters.map((tag) => (
            <button
              key={tag.key}
              type="button"
              onClick={tag.onRemove}
              className="flex shrink-0 items-center gap-1 rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary"
            >
              {tag.label}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
