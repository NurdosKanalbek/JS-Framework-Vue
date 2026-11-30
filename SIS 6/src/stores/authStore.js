import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('authToken') || '',
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },

  actions: {
    login(username, password) {
      if (username !== 'student' || password !== '1234') {
        return false
      }

      this.token = btoa(`${username}-${Date.now()}`)
      localStorage.setItem('authToken', this.token)
      return true
    },

    logout() {
      this.token = ''
      localStorage.removeItem('authToken')
    },
  },
})
