import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('@/views/Home/HomeView.vue') },
  { path: '/about', name: 'About', component: () => import('@/views/About/AboutView.vue') },
  { path: '/contact', name: 'Contact', component: () => import('@/views/Contact/ContactView.vue') },
  { path: '/pricing', name: 'Pricing', component: () => import('@/views/Pricing/PricingView.vue') },
  { path: '/login', name: 'Login', component: () => import('@/views/Login/LoginView.vue') },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register/RegisterView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
