import { describe, it, expect } from 'vitest'
import { useDashboard } from '../../src/composables/useDashboard'

describe('useDashboard', () => {
  it('addWidget increases widgetCount', () => {
    const { addWidget, widgetCount } = useDashboard()
    expect(widgetCount.value).toBe(0)
    addWidget({ id: 1, title: 'A' })
    expect(widgetCount.value).toBe(1)
  })
})
