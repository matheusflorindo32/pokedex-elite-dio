<script setup lang="ts">
interface Props {
  message: string
}

defineProps<Props>()
const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-12 gap-4 text-center">
    <div class="text-4xl">😕</div>
    <p class="text-gray-600 font-medium">{{ message }}</p>
    <button
      @click="emit('retry')"
      class="px-4 py-2 bg-pokemon-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
    >
      Tentar novamente
    </button>
  </div>
</template>
