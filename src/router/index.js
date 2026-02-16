import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import GiftsView from '../views/GiftsView.vue'
import ConfirmView from '../views/ConfirmView.vue'
import DetailsView from '../views/DetailsView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/presentes',
    name: 'gifts',
    component: GiftsView
  },
  {
    path: '/confirmacao',
    name: 'confirm',
    component: ConfirmView
  },
  {
    path: '/detalhes',
    name: 'details',
    component: DetailsView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
