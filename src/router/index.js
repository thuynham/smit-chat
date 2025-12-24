import { createRouter, createWebHistory } from 'vue-router'
import Connect from '../views/Connect.vue'
import OTP from '../views/OTP.vue'
import Chat from '../views/Chat.vue'

const routes = [
    { path: '/', redirect: '/connect' },
    {
        path: '/connect',
        name: 'Connect',
        component: Connect,
    },
    {
        path: '/connect/chat',
        component: Chat,
    },
    {
        path: '/otp',
        name: 'OTP',
        component: OTP
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router