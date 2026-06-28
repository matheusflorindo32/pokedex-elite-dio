<script setup lang="ts">
interface Props {
  title: string
  description: string
  icon?: string
}

withDefaults(defineProps<Props>(), {
  icon: '🔍'
})
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 text-center">
    <div class="text-6xl mb-4">{{ icon }}</div>
    <h3 class="text-lg font-bold text-gray-800 mb-2">{{ title }}</h3>
    <p class="text-gray-500 max-w-md">{{ description }}</p>
  </div>
</template>
