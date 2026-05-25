import moment from 'jalali-moment'

const DISPLAY_FORMAT = 'jYYYY/jMM/jDD'
const API_JALALI_FORMAT = 'jYYYY/jMM/jDD'
const API_GREGORIAN_FORMATS = ['YYYY-MM-DD', 'YYYY/MM/DD', 'YYYY-M-D'] as const

function looksGregorianYear(year: number): boolean {
  return year >= 1700 && year <= 2100
}

function looksJalaliYear(year: number): boolean {
  return year >= 1300 && year <= 1500
}

/** Format a date string for Shamsi (Jalali) display. */
export function formatShamsiDate(value: string | null | undefined): string {
  if (!value || !String(value).trim()) return ''

  const raw = String(value).trim()

  const period = raw.match(/^(\d{4})-(\d{2})$/)
  if (period) {
    const y = parseInt(period[1], 10)
    if (looksJalaliYear(y)) {
      return `${period[1]}/${period[2]}`
    }
  }

  const parsed = parseInput(raw)
  if (!parsed) return raw

  return parsed.locale('fa').format(DISPLAY_FORMAT)
}

/** Convert user/API date input to YYYY-MM-DD for the API. */
export function toApiDateString(value: string): string {
  const raw = value.trim()
  if (!raw) return ''

  const yearMatch = raw.match(/^(\d{4})/)
  const inputYear = yearMatch ? parseInt(yearMatch[1], 10) : 0
  if (looksJalaliYear(inputYear)) {
    const asJalali = moment.from(raw.replace(/-/g, '/'), 'fa', API_JALALI_FORMAT)
    if (asJalali.isValid()) {
      return asJalali.locale('en').format('YYYY-MM-DD')
    }
  }

  const parsed = parseGregorian(raw.replace(/\//g, '-'))
  if (parsed) return parsed.format('YYYY-MM-DD')

  const loose = moment(raw)
  return loose.isValid() ? loose.format('YYYY-MM-DD') : raw
}

function parseInput(raw: string): moment.Moment | null {
  if (raw.includes('T')) {
    const datePart = raw.split('T')[0]
    const m = moment(datePart, 'YYYY-MM-DD', true)
    if (m.isValid()) return m
  }

  const iso = moment(raw, moment.ISO_8601, true)
  if (iso.isValid()) return iso

  const slashNorm = raw.replace(/\//g, '-')
  const yearMatch = slashNorm.match(/^(\d{4})/)
  const year = yearMatch ? parseInt(yearMatch[1], 10) : 0

  if (looksGregorianYear(year)) {
    return parseGregorian(slashNorm)
  }

  const asJalali = moment.from(raw.replace(/-/g, '/'), 'fa', API_JALALI_FORMAT)
  if (asJalali.isValid()) return asJalali

  return parseGregorian(slashNorm)
}

function parseGregorian(normalized: string): moment.Moment | null {
  for (const fmt of API_GREGORIAN_FORMATS) {
    const m = moment(normalized, fmt, true)
    if (m.isValid()) return m
  }
  const loose = moment(normalized)
  return loose.isValid() ? loose : null
}

const JALALI_MONTH_NAMES = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
] as const

/** Current Jalali month as period_key (e.g. 1404-02). */
export function currentJalaliMonthKey(): string {
  const raw = moment().locale('fa').format('jYYYY-jMM')
  const [year, month] = raw.split('-')
  return `${year}-${month.padStart(2, '0')}`
}

export function parseMonthKey(key: string): { year: number; month: number } {
  const [y, mo] = key.split('-').map((n) => parseInt(n, 10))
  return { year: y, month: mo }
}

export function buildMonthKey(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, '0')}`
}

export function jalaliMonthLabel(month: number): string {
  return JALALI_MONTH_NAMES[month - 1] ?? String(month)
}

export function formatMonthPeriodLabel(periodKey: string): string {
  const { year, month } = parseMonthKey(periodKey)
  return `${jalaliMonthLabel(month)} ${year}`
}

/** Format a period key such as 1404-02 as 1404/02. */
export function formatShamsiPeriodKey(key: string): string {
  const raw = key.trim()
  const period = raw.match(/^(\d{4})-(\d{2})$/)
  if (period) {
    const y = parseInt(period[1], 10)
    if (looksJalaliYear(y)) {
      return `${period[1]}/${period[2]}`
    }
  }
  return formatShamsiDate(raw) || raw
}
