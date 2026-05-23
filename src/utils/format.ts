const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => persianDigits[Number(d)])
}

export function formatToman(amount: number, persian = true): string {
  const formatted = amount.toLocaleString('en-US')
  return persian ? toPersianDigits(formatted) : formatted
}

export function formatTomanWithSuffix(amount: number): string {
  return `${formatToman(amount)} تومان`
}

export const fundLabels: Record<string, string> = {
  place: 'محل',
  mosque: 'مسجد',
}

export const statusLabels: Record<string, string> = {
  pending: 'در انتظار',
  approved: 'تایید شده',
  rejected: 'رد شده',
  unpaid: 'بدهکار',
  partial: 'ناقص',
  paid: 'پرداخت شده',
}
