<script setup lang="ts">
import type { PokemonStat } from '@/types/pokemon'

interface Props {
  stats: PokemonStat[]
}

defineProps<Props>()

const getStatColor = (name: string): string => {
  const colors: Record<string, string> = {
    hp: 'bg-pokemon-red',
    attack: 'bg-pokemon-yellow',
    defense: 'bg-pokemon-blue',
    'special-attack': 'bg-pokemon-purple',
    'special-defense': 'bg-pokemon-green',
    speed: 'bg-pokemon-type-ice'
  }
  return colors[name] || 'bg-gray-400'
}

const getStatLabel = (name: string): string => {
  const labels: Record<string, string> = {
    hp: 'HP',
    attack: 'Ataque',
    defense: 'Defesa',
    'special-attack': 'Ataque Esp.',
    'special-defense': 'Defesa Esp.',
    speed: 'Velocidade'
  }
  return labels[name] || name
}

const getMaxValue = (value: number): number => {
  return Math.max(value, 100)
}
</script>

<template>
  <div class="space-y-3">
    <div v-for="stat in stats" :key="stat.name" class="flex items-center gap-3">
      <span class="w-24 text-sm font-medium text-gray-600 capitalize">{{ getStatLabel(stat.name) }}</span>
      <div class="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          :class="['h-full rounded-full transition-all duration-700', getStatColor(stat.name)]"
          :style="{ width: `${Math.min((stat.value / 255) * 100, 100)}%` }"
        />
      </div>
      <span class="w-8 text-sm font-bold text-gray-700 text-right">{{ stat.value }}</span>
    </div>
  </div>
</template>
