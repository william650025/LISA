import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Landing',
    component: () => import('../views/shared/LandingView.vue'),
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/admin/AdminDashboard.vue'),
  },
  {
    path: '/tech',
    name: 'Technologist',
    component: () => import('../views/technologist/TechDashboard.vue'),
  },
  {
    path: '/client',
    name: 'Client',
    component: () => import('../views/client/ClientDashboard.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
