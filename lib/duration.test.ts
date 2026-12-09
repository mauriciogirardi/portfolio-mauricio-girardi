import { describe, expect, it } from 'vitest'
import { formatDurationSince } from './duration'

const at = (iso: string) => new Date(`${iso}T12:00:00Z`)

describe('formatDurationSince', () => {
  it('counts calendar months since the start month', () => {
    expect(formatDurationSince('2026-09', 'pt', at('2026-12-09'))).toBe('3 meses')
    expect(formatDurationSince('2026-09', 'en', at('2026-12-09'))).toBe('3 months')
  })

  it('uses singular units', () => {
    expect(formatDurationSince('2026-09', 'pt', at('2026-10-01'))).toBe('1 mês')
    expect(formatDurationSince('2026-09', 'en', at('2027-09-15'))).toBe('1 year')
  })

  it('combines years and months', () => {
    expect(formatDurationSince('2024-05', 'pt', at('2026-09-01'))).toBe('2 anos e 4 meses')
    expect(formatDurationSince('2024-05', 'en', at('2026-09-01'))).toBe('2 years and 4 months')
  })

  it('shows at least 1 month in the start month', () => {
    expect(formatDurationSince('2026-09', 'pt', at('2026-09-20'))).toBe('1 mês')
  })
})
