import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '../../src/stores/user'

beforeEach(() => {
  setActivePinia(createPinia())
})

describe('useUserStore', () => {
  it('logout clears user', () => {
    const store = useUserStore()
    store.setUser({ name: 'Jane', email: 'j@x.co' })
    store.logout()
    expect(store.name).toBeNull()
    expect(store.isLoggedIn).toBe(false)
  })
})
