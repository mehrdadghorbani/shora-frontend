declare module 'jalali-moment' {
  import type { Moment } from 'moment'
  const moment: typeof import('moment') & {
    from(input: string, locale: string, format: string): Moment
  }
  export default moment
}
