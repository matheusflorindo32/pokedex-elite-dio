<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'

const favorites = useFavoritesStore()

const navLinks = [
  { to: '/', label: 'Início', icon: '🏠' },
  { to: '/pokemon', label: 'Pokédex', icon: '🔍' },
  { to: '/favorites', label: 'Favoritos', icon: '❤️' },
  { to: '/compare', label: 'Comparar', icon: '⚖️' },
  { to: '/about', label: 'Sobre', icon: 'ℹ️' }
]
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-pokemon-border shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <RouterLink to="/" class="flex items-center gap-2 group">
          <span class="text-3xl group-hover:animate-bounce">⚡</span>
          <span class="text-xl font-bold text-pokemon-text">Pokédex<span class="text-pokemon-blue">Elite</span></span>
        </RouterLink>

        <nav class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-pokemon-blue hover:bg-blue-50 transition-colors"
            active-class="text-pokemon-blue bg-blue-50"
          >
            <span class="mr-1">{{ link.icon }}</span>{{ link.label }}
            <span v-if="link.to === '/favorites' && favorites.favoriteCount > 0"
              class="ml-1 px-1.5 py-0.5 text-xs bg-pokemon-red text-white rounded-full">
              {{ favorites.favoriteCount }}
            </span>
          </RouterLink>
        </nav>

        <!-- Mobile menu button -->
        <button class="md:hidden p-2 rounded-lg hover:bg-gray-100">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>
