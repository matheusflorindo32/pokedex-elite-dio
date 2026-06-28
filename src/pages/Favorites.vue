<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import { PokemonService } from '@/services/pokemon'
import PokemonCard from '@/components/pokemon/PokemonCard.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import type { PokemonListItem } from '@/types/pokemon'

const favorites = useFavoritesStore()
const favoritePokemons = ref<PokemonListItem[]>([])
const loading = ref(true)

const loadFavorites = async () => {
  loading.value = true
  favoritePokemons.value = []

  const promises = favorites.favorites.map(async (id) => {
    try {
      const pokemon = await PokemonService.getPokemonById(id)
      return {
        name: pokemon.name,
        url: `https://pokeapi.co/api/v2/pokemon/${id}/`,
        id: pokemon.id,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        types: pokemon.types.map(t => t.name)
      }
    } catch {
      return null
    }
  })

  const results = await Promise.all(promises)
  favoritePokemons.value = results.filter((p): p is PokemonListItem => p !== null)
  loading.value = false
}

onMounted(loadFavorites)
watch(() => favorites.favorites, loadFavorites, { deep: true })
</script>

<template>
  <div class="min-h-screen bg-pokemon-light">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-pokemon-text mb-2">❤️ Meus Favoritos</h1>
        <p class="text-gray-600">
          {{ favoritePokemons.length }} Pokémon favoritado{{ favoritePokemons.length !== 1 ? 's' : '' }}
        </p>
      </div>

      <div v-if="loading" class="flex justify-center py-12">
        <div class="w-12 h-12 border-4 border-blue-200 border-t-pokemon-blue rounded-full animate-spin"></div>
      </div>

      <EmptyState
        v-else-if="favoritePokemons.length === 0"
        title="Nenhum favorito ainda"
        description="Explore a Pokédex e clique no coração para salvar seus Pokémon preferidos!"
        icon="💔"
      />

      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
      >
        <PokemonCard
          v-for="pokemon in favoritePokemons"
          :key="pokemon.id"
          :pokemon="pokemon"
        />
      </div>
    </div>
  </div>
</template>
