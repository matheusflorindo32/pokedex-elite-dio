<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  search: [value: string]
}>()

const localValue = ref(props.modelValue)
let debounceTimer: ReturnType<typeof setTimeout>

watch(localValue, (newValue) => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    emit('update:modelValue', newValue)
    emit('search', newValue)
  }, 400)
})
</script>

<template>
  <div class="relative max-w-xl mx-auto">
    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
      <span class="text-gray-400 text-lg">🔍</span>
    </div>
    <input
      v-model="localValue"
      type="text"
      placeholder="Buscar por nome ou número..."
      class="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-pokemon-blue focus:ring-2 focus:ring-blue-100 outline-none transition-all text-gray-700 placeholder-gray-400"
      aria-label="Buscar Pokémon por nome ou número"
    >
  </div>
</template>
