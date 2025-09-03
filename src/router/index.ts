import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
      meta: {
        title: 'Home - Micro Report'
      }
    },
    {
      path: '/reports',
      name: 'Reports',
      // Lazy-loaded route example
      component: () => import('../views/Reports.vue'),
      meta: {
        title: 'Reports - Micro Report'
      }
    },
    {
      path: '/demo',
      name: 'ShadcnDemo',
      // Lazy-loaded route example
      component: () => import('../components/ShadcnDemo.vue'),
      meta: {
        title: 'shadcn-style Components - Micro Report'
      }
    },
    {
      path: '/stores',
      name: 'StoreDemo',
      // Lazy-loaded route example
      component: () => import('../components/StoreDemo.vue'),
      meta: {
        title: 'Pinia Stores - Micro Report'
      }
    },
    {
      path: '/about',
      name: 'About',
      // Lazy-loaded route example
      component: () => import('../views/About.vue'),
      meta: {
        title: 'About - Micro Report'
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/Unauthorize.vue'),
      meta: {
        title: '404 - Not Found'
      }
    }
  ]
})

// Update document title on route change
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title as string
  }
  next()
})

export default router