import { ref } from 'vue'
import { PokemonService } from '@/services/pokemon'
import type { PokemonListItem, Pokemon } from '@/types/pokemon'

export function usePokemon() {
  const pokemons = ref<PokemonListItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const count = ref(0)
  const offset = ref(0)
  const limit = 20

  async function fetchPokemons() {
    loading.value = true
    error.value = null
    try {
      const data = await PokemonService.getPokemonList(limit, offset.value)
      pokemons.value = [...pokemons.value, ...data.results]
      count.value = data.count
      offset.value += limit
    } catch (err) {
      error.value = 'Erro ao carregar Pokémon. Tente novamente.'
    } finally {
      loading.value = false
    }
  }

  async function searchPokemon(query: string) {
    loading.value = true
    error.value = null
    try {
      const results = await PokemonService.searchPokemon(query)
      pokemons.value = results
      count.value = results.length
    } catch (err) {
      error.value = 'Nenhum Pokémon encontrado.'
    } finally {
      loading.value = false
    }
  }

  async function filterByType(type: string) {
    loading.value = true
    error.value = null
    try {
      const results = await PokemonService.getPokemonByType(type)
      pokemons.value = results
      count.value = results.length
    } catch (err) {
      error.value = 'Erro ao filtrar por tipo.'
    } finally {
      loading.value = false
    }
  }

  async function getPokemonDetail(id: number): Promise<Pokemon | null> {
    loading.value = true
    error.value = null
    try {
      return await PokemonService.getPokemonById(id)
    } catch (err) {
      error.value = 'Pokémon não encontrado.'
      return null
    } finally {
      loading.value = false
    }
  }

  function reset() {
    pokemons.value = []
    offset.value = 0
    count.value = 0
    error.value = null
  }

  return {
    pokemons,
    loading,
    error,
    count,
    fetchPokemons,
    searchPokemon,
    filterByType,
    getPokemonDetail,
    reset
  }
}
