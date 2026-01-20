import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: null,
    email: null,
    // TODO: move to a separate auth store when we split; see ROADMAP "Unify state"
    isLoggedIn: false
  }),
  actions: {
    setUser (payload) {
      this.name = payload.name
      this.email = payload.email
      this.isLoggedIn = true
    },
    logout () {
      this.name = null
      this.email = null
      this.isLoggedIn = false
    }
  }
})
