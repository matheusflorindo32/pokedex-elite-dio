import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/pokemon', name: 'PokemonList', component: () => import('@/pages/PokemonList.vue') },
  { path: '/pokemon/:id', name: 'PokemonDetail', component: () => import('@/pages/PokemonDetail.vue') },
  { path: '/favorites', name: 'Favorites', component: () => import('@/pages/Favorites.vue') },
  { path: '/compare', name: 'Compare', component: () => import('@/pages/Compare.vue') },
  { path: '/about', name: 'About', component: () => import('@/pages/About.vue') }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
