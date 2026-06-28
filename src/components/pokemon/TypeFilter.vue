<script setup lang="ts">
import { TYPE_BG_COLORS } from '@/types/pokemon'

const types = Object.keys(TYPE_BG_COLORS)

const emit = defineEmits<{
  filter: [type: string]
  clear: []
}>()

const getTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    normal: 'Normal', fire: 'Fogo', water: 'Água', electric: 'Elétrico',
    grass: 'Grama', ice: 'Gelo', fighting: 'Lutador', poison: 'Veneno',
    ground: 'Terra', flying: 'Voador', psychic: 'Psíquico', bug: 'Inseto',
    rock: 'Rocha', ghost: 'Fantasma', dragon: 'Dragão', dark: 'Sombrio',
    steel: 'Aço', fairy: 'Fada'
  }
  return labels[type] || type
}
</script>

<template>
  <div class="flex flex-wrap gap-2 justify-center">
    <button
      v-for="type in types"
      :key="type"
      @click="emit('filter', type)"
      class="px-3 py-1.5 rounded-full text-xs font-bold text-white uppercase tracking-wider transition-transform hover:scale-105 shadow-sm"
      :style="{ backgroundColor: TYPE_BG_COLORS[type] }"
      :aria-label="`Filtrar por ${getTypeLabel(type)}`"
    >
      {{ getTypeLabel(type) }}
    </button>
    <button
      @click="emit('clear')"
      class="px-3 py-1.5 rounded-full text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
      aria-label="Limpar filtros"
    >
      ✕ Limpar
    </button>
  </div>
</template>
