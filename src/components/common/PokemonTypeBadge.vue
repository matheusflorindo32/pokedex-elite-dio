<script setup lang="ts">
import { TYPE_COLORS } from '@/types/pokemon'

interface Props {
  type: string
}

const props = defineProps<Props>()

const getTypeColor = (type: string): string => {
  return TYPE_COLORS[type] || 'bg-gray-400'
}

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
  <span
    :class="[
      getTypeColor(props.type),
      'px-2.5 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider shadow-sm'
    ]"
  >
    {{ getTypeLabel(props.type) }}
  </span>
</template>
