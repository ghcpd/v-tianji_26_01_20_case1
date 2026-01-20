import { describe, it, expect } from 'vitest'
import { formatDate } from '../../src/utils/date'

describe('formatDate', () => {
  it('returns empty string for null/undefined', () => {
    expect(formatDate(null)).toBe('')
    expect(formatDate(undefined)).toBe('')
  })

  it('formats Date instance', () => {
    const d = new Date('2024-01-15')
    expect(formatDate(d)).toMatch(/1\/15\/2024|15\/1\/2024|2024\/1\/15/)
  })
})
