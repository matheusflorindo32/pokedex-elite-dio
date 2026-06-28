<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'
import { PokemonService } from '@/services/pokemon'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'
import PokemonTypeBadge from '@/components/common/PokemonTypeBadge.vue'
import StatsBar from '@/components/pokemon/StatsBar.vue'
import type { Pokemon, PokemonSpecies } from '@/types/pokemon'

const route = useRoute()
const favorites = useFavoritesStore()

const pokemon = ref<Pokemon | null>(null)
const species = ref<PokemonSpecies | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const fetchPokemon = async () => {
  const id = parseInt(route.params.id as string)
  if (!id) return

  loading.value = true
  error.value = null

  try {
    pokemon.value = await PokemonService.getPokemonById(id)
    species.value = await PokemonService.getPokemonSpecies(id)
  } catch (err) {
    error.value = 'Pokémon não encontrado.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchPokemon)

const formatId = (id: number) => `#${id.toString().padStart(3, '0')}`
const formatHeight = (h: number) => `${h.toFixed(1)} m`
const formatWeight = (w: number) => `${w.toFixed(1)} kg`
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
</script>

<template>
  <div class="min-h-screen bg-pokemon-light">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <RouterLink
        to="/pokemon"
        class="inline-flex items-center gap-2 text-gray-600 hover:text-pokemon-blue transition-colors mb-6"
      >
        ← Voltar para lista
      </RouterLink>

      <LoadingSpinner v-if="loading" />
      <ErrorMessage v-else-if="error" :message="error" @retry="fetchPokemon" />

      <div v-else-if="pokemon" class="space-y-8">
        <!-- Header Card -->
        <div class="bg-white rounded-2xl shadow-card border border-pokemon-border overflow-hidden">
          <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-8 flex flex-col md:flex-row items-center gap-8">
            <div class="relative">
              <img
                :src="pokemon.image"
                :alt="`Imagem oficial de ${capitalize(pokemon.name)}`"
                class="w-48 h-48 object-contain drop-shadow-lg"
              />
            </div>
            <div class="text-center md:text-left flex-1">
              <span class="text-sm font-bold text-gray-400">{{ formatId(pokemon.id) }}</span>
              <h1 class="text-3xl font-bold text-pokemon-text capitalize mb-3">{{ pokemon.name }}</h1>
              <div class="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                <PokemonTypeBadge
                  v-for="type in pokemon.types"
                  :key="type.name"
                  :type="type.name"
                />
              </div>
              <button
                @click="favorites.toggleFavorite(pokemon.id)"
                class="px-4 py-2 rounded-xl font-medium transition-colors"
                :class="favorites.isFavorite(pokemon.id)
                  ? 'bg-pokemon-red text-white hover:bg-red-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
              >
                {{ favorites.isFavorite(pokemon.id) ? '❤️ Favoritado' : '🤍 Favoritar' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Info Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Stats -->
          <div class="bg-white rounded-2xl shadow-card border border-pokemon-border p-6">
            <h2 class="text-xl font-bold text-pokemon-text mb-4">📊 Stats Base</h2>
            <StatsBar :stats="pokemon.stats" />
          </div>

          <!-- Info -->
          <div class="bg-white rounded-2xl shadow-card border border-pokemon-border p-6">
            <h2 class="text-xl font-bold text-pokemon-text mb-4">ℹ️ Informações</h2>
            <div class="grid grid-cols-2 gap-4">
              <div class="text-center p-3 bg-blue-50 rounded-xl">
                <div class="text-sm text-gray-500">Altura</div>
                <div class="font-bold text-pokemon-text">{{ formatHeight(pokemon.height) }}</div>
              </div>
              <div class="text-center p-3 bg-blue-50 rounded-xl">
                <div class="text-sm text-gray-500">Peso</div>
                <div class="font-bold text-pokemon-text">{{ formatWeight(pokemon.weight) }}</div>
              </div>
              <div class="text-center p-3 bg-blue-50 rounded-xl">
                <div class="text-sm text-gray-500">Experiência Base</div>
                <div class="font-bold text-pokemon-text">{{ pokemon.baseExperience }}</div>
              </div>
              <div class="text-center p-3 bg-blue-50 rounded-xl">
                <div class="text-sm text-gray-500">Habilidades</div>
                <div class="font-bold text-pokemon-text">{{ pokemon.abilities.length }}</div>
              </div>
            </div>

            <!-- Abilities -->
            <div class="mt-4">
              <h3 class="font-bold text-gray-700 mb-2">Habilidades:</h3>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="ability in pokemon.abilities"
                  :key="ability.name"
                  class="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium capitalize"
                  :class="ability.isHidden ? 'text-pokemon-purple' : 'text-gray-700'"
                >
                  {{ ability.name }}
                  <span v-if="ability.isHidden" class="text-xs ml-1">(Oculta)</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Moves -->
        <div class="bg-white rounded-2xl shadow-card border border-pokemon-border p-6">
          <h2 class="text-xl font-bold text-pokemon-text mb-4">⚔️ Movimentos Principais</h2>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="move in pokemon.moves"
              :key="move.name"
              class="px-3 py-1.5 bg-gradient-to-r from-pokemon-blue to-blue-600 text-white rounded-lg text-sm font-medium capitalize"
            >
              {{ move.name.replace('-', ' ') }}
            </span>
          </div>
        </div>

        <!-- Description -->
        <div v-if="species" class="bg-white rounded-2xl shadow-card border border-pokemon-border p-6">
          <h2 class="text-xl font-bold text-pokemon-text mb-4">📝 Descrição</h2>
          <p class="text-gray-600 leading-relaxed">{{ species.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
