<script setup lang="ts">
import { useFavoritesStore } from '@/stores/favorites'
import PokemonTypeBadge from '@/components/common/PokemonTypeBadge.vue'
import type { PokemonListItem } from '@/types/pokemon'

interface Props {
  pokemon: PokemonListItem
}

const props = defineProps<Props>()
const favorites = useFavoritesStore()

const formatId = (id: number): string => {
  return `#${id.toString().padStart(3, '0')}`
}
</script>

<template>
  <div class="group relative bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border border-pokemon-border hover:-translate-y-1">
    <button
      @click.stop="favorites.toggleFavorite(pokemon.id)"
      class="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors shadow-sm"
      :aria-label="favorites.isFavorite(pokemon.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos'"
    >
      <span class="text-xl transition-transform" :class="favorites.isFavorite(pokemon.id) ? 'text-pokemon-red scale-110' : 'text-gray-300 hover:text-pokemon-red'">
        {{ favorites.isFavorite(pokemon.id) ? '❤️' : '🤍' }}
      </span>
    </button>

    <RouterLink :to="`/pokemon/${pokemon.id}`" class="block">
      <div class="relative bg-gradient-to-b from-blue-50 to-white p-6 flex justify-center">
        <img
          :src="pokemon.image"
          :alt="`Imagem oficial de ${pokemon.name}`"
          class="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      <div class="p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold text-gray-400">{{ formatId(pokemon.id) }}</span>
        </div>

        <h3 class="text-lg font-bold text-pokemon-text capitalize mb-3">{{ pokemon.name }}</h3>

        <div class="flex flex-wrap gap-1.5">
          <PokemonTypeBadge
            v-for="type in pokemon.types"
            :key="type"
            :type="type"
          />
        </div>
      </div>
    </RouterLink>
  </div>
</template>