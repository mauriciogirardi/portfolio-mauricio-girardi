import type { Language } from '@/lib/i18n/translations'

const UNITS: Record<Language, { year: [string, string]; month: [string, string]; and: string }> = {
  pt: { year: ['ano', 'anos'], month: ['mês', 'meses'], and: ' e ' },
  en: { year: ['year', 'years'], month: ['month', 'months'], and: ' and ' },
}

/**
 * Formats the time elapsed since `start` (a `YYYY-MM` string) until `now`,
 * e.g. "1 ano e 3 meses" / "1 year and 3 months". Counts whole calendar months
 * (Sep → Dec = 3 months), with a minimum of 1 month.
 */
export function formatDurationSince(start: string, language: Language, now = new Date()): string {
  const [startYear, startMonth] = start.split('-').map(Number)
  const totalMonths = Math.max(
    1,
    (now.getUTCFullYear() - startYear) * 12 + (now.getUTCMonth() + 1 - startMonth),
  )

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const units = UNITS[language]
  const plural = (count: number, [one, many]: [string, string]) =>
    `${count} ${count === 1 ? one : many}`

  const parts = []
  if (years > 0) parts.push(plural(years, units.year))
  if (months > 0) parts.push(plural(months, units.month))
  return parts.join(units.and)
}
