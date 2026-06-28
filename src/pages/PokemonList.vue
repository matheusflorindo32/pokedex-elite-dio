<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { usePokemon } from '@/composables/usePokemon'
import PokemonCard from '@/components/pokemon/PokemonCard.vue'
import SearchBar from '@/components/pokemon/SearchBar.vue'
import TypeFilter from '@/components/pokemon/TypeFilter.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const { pokemons, loading, error, count, fetchPokemons, searchPokemon, filterByType, reset } = usePokemon()
const searchQuery = ref('')
const activeFilter = ref('')

onMounted(() => fetchPokemons())

const handleSearch = async (query: string) => {
  if (!query.trim()) {
    reset()
    await fetchPokemons()
    return
  }
  await searchPokemon(query)
}

const handleFilter = async (type: string) => {
  activeFilter.value = type
  await filterByType(type)
}

const clearFilter = async () => {
  activeFilter.value = ''
  reset()
  await fetchPokemons()
}

const loadMore = async () => {
  await fetchPokemons()
}
</script>

<template>
  <div class="min-h-screen bg-pokemon-light">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-pokemon-text mb-2">🔍 Pokédex</h1>
        <p class="text-gray-600">
          {{ count > 0 ? `${pokemons.length} de ${count} Pokémon` : 'Carregando...' }}
        </p>
      </div>

      <!-- Search -->
      <div class="mb-6">
        <SearchBar
          v-model="searchQuery"
          @search="handleSearch"
        />
      </div>

      <!-- Filters -->
      <div class="mb-8">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-medium text-gray-600">Filtrar por tipo:</span>
          <button
            v-if="activeFilter"
            @click="clearFilter"
            class="text-sm text-pokemon-blue hover:underline"
          >
            ✕ Limpar filtro
          </button>
        </div>
        <TypeFilter
          @filter="handleFilter"
          @clear="clearFilter"
        />
      </div>

      <!-- Loading -->
      <LoadingSpinner v-if="loading && pokemons.length === 0" />

      <!-- Error -->
      <ErrorMessage
        v-else-if="error"
        :message="error"
        @retry="reset(); fetchPokemons()"
      />

      <!-- Empty -->
      <EmptyState
        v-else-if="pokemons.length === 0 && !loading"
        title="Nenhum Pokémon encontrado"
        description="Tente buscar com outro termo ou limpe os filtros."
        icon="🔍"
      />

      <!-- Grid -->
      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
      >
        <PokemonCard
          v-for="pokemon in pokemons"
          :key="pokemon.id"
          :pokemon="pokemon"
        />
      </div>

      <!-- Load More -->
      <div v-if="pokemons.length > 0 && pokemons.length < count" class="text-center mt-8">
        <button
          @click="loadMore"
          :disabled="loading"
          class="px-6 py-3 bg-pokemon-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {{ loading ? 'Carregando...' : 'Carregar mais' }}
        </button>
      </div>
    </div>
  </div>
</template>
