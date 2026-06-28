<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'

const favorites = useFavoritesStore()

const stats = [
  { label: 'Pokémon', value: 1010, icon: '🔴' },
  { label: 'Tipos', value: 18, icon: '⚡' },
  { label: 'Favoritos', value: favorites.favoriteCount, icon: '❤️' },
  { label: 'Gerações', value: 9, icon: '🎮' }
]

const features = [
  { icon: '🔍', title: 'Busca Inteligente', desc: 'Encontre Pokémon por nome ou ID com debounce' },
  { icon: '⚡', title: 'Filtros por Tipo', desc: '18 tipos diferentes com chips coloridos' },
  { icon: '❤️', title: 'Favoritos', desc: 'Salve seus Pokémon preferidos no LocalStorage' },
  { icon: '⚖️', title: 'Comparador', desc: 'Compare stats de dois Pokémon lado a lado' },
  { icon: '📱', title: 'Responsivo', desc: 'Perfeito em desktop, tablet e mobile' },
  { icon: '♿', title: 'Acessível', desc: 'Alt text, contraste, navegação por teclado' }
]
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-blue-50 to-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <!-- Hero -->
      <div class="text-center mb-16">
        <div class="text-6xl mb-4">⚡</div>
        <h1 class="text-5xl font-extrabold text-pokemon-text mb-4">
          Pokédex <span class="text-pokemon-blue">Elite</span> DIO
        </h1>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Uma evolução premium da Pokédex clássica, construída com 
          <span class="font-semibold text-pokemon-blue">Vue 3</span>, 
          <span class="font-semibold text-pokemon-blue">TypeScript</span> e 
          <span class="font-semibold text-pokemon-blue">PokéAPI</span>.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink
            to="/pokemon"
            class="px-8 py-3 bg-pokemon-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            🔍 Explorar Pokémon
          </RouterLink>
          <RouterLink
            to="/about"
            class="px-8 py-3 bg-white text-pokemon-blue font-bold rounded-xl border-2 border-pokemon-blue hover:bg-blue-50 transition-colors"
          >
            ℹ️ Sobre o Projeto
          </RouterLink>
        </div>
      </div>

      <!-- Stats Dashboard -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="bg-white rounded-xl p-6 text-center shadow-card border border-pokemon-border hover:shadow-card-hover transition-shadow"
        >
          <div class="text-3xl mb-2">{{ stat.icon }}</div>
          <div class="text-2xl font-bold text-pokemon-text">{{ stat.value }}</div>
          <div class="text-sm text-gray-500">{{ stat.label }}</div>
        </div>
      </div>

      <!-- Features -->
      <div class="mb-16">
        <h2 class="text-2xl font-bold text-center text-pokemon-text mb-8">
          ✨ Funcionalidades Premium
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="bg-white rounded-xl p-6 shadow-card border border-pokemon-border hover:shadow-card-hover transition-shadow"
          >
            <div class="text-3xl mb-3">{{ feature.icon }}</div>
            <h3 class="font-bold text-pokemon-text mb-2">{{ feature.title }}</h3>
            <p class="text-gray-600 text-sm">{{ feature.desc }}</p>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center bg-pokemon-dark rounded-2xl p-8 text-white">
        <h2 class="text-2xl font-bold mb-4">🚀 Pronto para começar?</h2>
        <p class="text-gray-300 mb-6">
          Explore todos os Pokémon, salve seus favoritos e compare stats.
        </p>
        <RouterLink
          to="/pokemon"
          class="inline-block px-8 py-3 bg-pokemon-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
        >
          Começar Exploração →
        </RouterLink>
      </div>
    </div>
  </div>
</template>
