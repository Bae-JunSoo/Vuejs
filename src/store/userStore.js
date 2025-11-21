import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
    state: () => ({
        user: JSON.parse(localStorage.getItem('user')) || null
    }),

    getters: {
        isLogin: (state) => !!state.user
    },

    actions: {
        login(id, pw) {
            const saved = JSON.parse(localStorage.getItem('userData'))
            if (saved && saved.id === id && saved.pw === pw) {
                this.user = saved
                localStorage.setItem('user', JSON.stringify(saved))
                return true
            }
            return false
        },
        logout() {
            this.user = null
            localStorage.removeItem('user')
        }
    }
})
