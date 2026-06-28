<script setup lang="ts">
import { ref } from 'vue'
import { PokemonService } from '@/services/pokemon'
import PokemonTypeBadge from '@/components/common/PokemonTypeBadge.vue'
import StatsBar from '@/components/pokemon/StatsBar.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import type { Pokemon } from '@/types/pokemon'

const pokemon1 = ref<Pokemon | null>(null)
const pokemon2 = ref<Pokemon | null>(null)
const search1 = ref('')
const search2 = ref('')
const loading1 = ref(false)
const loading2 = ref(false)
const error1 = ref('')
const error2 = ref('')

const loadPokemon = async (query: string, side: 'left' | 'right') => {
  if (!query.trim()) return

  const isLeft = side === 'left'
  const loading = isLeft ? loading1 : loading2
  const error = isLeft ? error1 : error2
  const pokemon = isLeft ? pokemon1 : pokemon2

  loading.value = true
  error.value = ''

  try {
    const id = parseInt(query)
    if (!isNaN(id) && id > 0) {
      pokemon.value = await PokemonService.getPokemonById(id)
    } else {
      pokemon.value = await PokemonService.getPokemonByName(query)
    }
  } catch {
    error.value = 'Pokémon não encontrado'
  } finally {
    loading.value = false
  }
}

const getWinner = (stat1: number, stat2: number) => {
  if (stat1 > stat2) return 'left'
  if (stat2 > stat1) return 'right'
  return 'tie'
}
</script>

<template>
  <div class="min-h-screen bg-pokemon-light">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-pokemon-text mb-2">⚖️ Comparador</h1>
        <p class="text-gray-600">Compare os stats de dois Pokémon lado a lado</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Left Pokemon -->
        <div class="space-y-4">
          <div class="flex gap-2">
            <input
              v-model="search1"
              type="text"
              placeholder="Nome ou ID do Pokémon 1"
              class="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-pokemon-blue focus:ring-2 focus:ring-blue-100 outline-none"
              @keyup.enter="loadPokemon(search1, 'left')"
            />
            <button
              @click="loadPokemon(search1, 'left')"
              class="px-4 py-3 bg-pokemon-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
            >
              🔍
            </button>
          </div>

          <div v-if="loading1" class="flex justify-center py-8">
            <LoadingSpinner />
          </div>

          <div v-else-if="error1" class="text-center py-8 text-red-500">
            {{ error1 }}
          </div>

          <div v-else-if="pokemon1" class="bg-white rounded-2xl shadow-card border border-pokemon-border p-6">
            <div class="text-center mb-4">
              <img :src="pokemon1.image" :alt="pokemon1.name" class="w-32 h-32 mx-auto object-contain" />
              <h2 class="text-2xl font-bold capitalize mt-2">{{ pokemon1.name }}</h2>
              <div class="flex justify-center gap-2 mt-2">
                <PokemonTypeBadge v-for="type in pokemon1.types" :key="type.name" :type="type.name" />
              </div>
            </div>
            <StatsBar :stats="pokemon1.stats" />
          </div>
        </div>

        <!-- Right Pokemon -->
        <div class="space-y-4">
          <div class="flex gap-2">
            <input
              v-model="search2"
              type="text"
              placeholder="Nome ou ID do Pokémon 2"
              class="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-pokemon-blue focus:ring-2 focus:ring-blue-100 outline-none"
              @keyup.enter="loadPokemon(search2, 'right')"
            />
            <button
              @click="loadPokemon(search2, 'right')"
              class="px-4 py-3 bg-pokemon-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
            >
              🔍
            </button>
          </div>

          <div v-if="loading2" class="flex justify-center py-8">
            <LoadingSpinner />
          </div>

          <div v-else-if="error2" class="text-center py-8 text-red-500">
            {{ error2 }}
          </div>

          <div v-else-if="pokemon2" class="bg-white rounded-2xl shadow-card border border-pokemon-border p-6">
            <div class="text-center mb-4">
              <img :src="pokemon2.image" :alt="pokemon2.name" class="w-32 h-32 mx-auto object-contain" />
              <h2 class="text-2xl font-bold capitalize mt-2">{{ pokemon2.name }}</h2>
              <div class="flex justify-center gap-2 mt-2">
                <PokemonTypeBadge v-for="type in pokemon2.types" :key="type.name" :type="type.name" />
              </div>
            </div>
            <StatsBar :stats="pokemon2.stats" />
          </div>
        </div>
      </div>

      <!-- Comparison Result -->
      <div v-if="pokemon1 && pokemon2" class="mt-8 bg-white rounded-2xl shadow-card border border-pokemon-border p-6">
        <h2 class="text-xl font-bold text-center mb-4">🏆 Resultado da Comparação</h2>
        <div class="grid grid-cols-3 gap-4 text-center">
          <div
            v-for="(stat, index) in pokemon1.stats"
            :key="stat.name"
            class="p-3 rounded-xl"
            :class="getWinner(stat.value, pokemon2.stats[index]?.value || 0) === 'left' ? 'bg-green-100' : getWinner(stat.value, pokemon2.stats[index]?.value || 0) === 'right' ? 'bg-red-100' : 'bg-gray-100'"
          >
            <div class="font-bold text-sm capitalize">{{ stat.name }}</div>
            <div class="text-lg font-bold">
              {{ stat.value }} vs {{ pokemon2.stats[index]?.value || 0 }}
            </div>
            <div class="text-xs mt-1">
              {{ getWinner(stat.value, pokemon2.stats[index]?.value || 0) === 'left' ? '🟢 ' + pokemon1.name : getWinner(stat.value, pokemon2.stats[index]?.value || 0) === 'right' ? '🔴 ' + pokemon2.name : '⚪ Empate' }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
