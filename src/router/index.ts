import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/tools',
    name: 'all-tools',
    component: () => import('../views/AllToolsPage.vue'),
  },
  {
    path: '/coleman',
    name: 'coleman',
    component: () => import('../views/ColemanPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
