import { defineStore } from 'pinia'

export interface SettingsState {
  locale: string
  theme: 'light' | 'dark' | 'system'
  notifications: boolean
}

export const useSettingsStore = defineStore('settings', {
  state: (): SettingsState => ({
    locale: 'en',
    theme: 'light',
    notifications: true
  }),
  actions: {
    setLocale (locale: string) {
      this.locale = locale
    },
    setTheme (theme: SettingsState['theme']) {
      this.theme = theme
      // TODO: apply to document; dark mode not fully implemented (see ROADMAP)
    },
    setNotifications (enabled: boolean) {
      this.notifications = enabled
    }
  }
})
