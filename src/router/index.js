import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/HomeView.vue') },
  { path: '/dashboard', name: 'Dashboard', component: () => import('../views/DashboardView.vue') },
  { path: '/settings', name: 'Settings', component: () => import('../views/SettingsView.vue') }
]

const router = createRouter({ history: createWebHistory(), routes })

// Workaround: guard was not firing on first load in some browsers (see CHANGELOG 0.6.0)
let initialLoad = true
router.beforeEach((to, from, next) => {
  if (initialLoad && from.name === undefined) {
    initialLoad = false
  }
  next()
})

export default router
