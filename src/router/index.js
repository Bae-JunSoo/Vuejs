import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '@/pages/HomePage.vue'
import RegisterPage from '@/pages/RegisterPage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import BoardPage from '@/pages/BoardPage.vue'
import ProfilePage from '@/pages/ProfilePage.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: HomePage },
        { path: '/register', component: RegisterPage },
        { path: '/login', component: LoginPage },
        { path: '/board', component: BoardPage },
        { path: '/profile', component: ProfilePage }
    ]
})

export default router
