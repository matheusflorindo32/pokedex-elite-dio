import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref<number[]>(JSON.parse(localStorage.getItem('pokemon-favorites') || '[]'))

  const isFavorite = computed(() => (id: number) => favorites.value.includes(id))
  const favoriteCount = computed(() => favorites.value.length)

  function toggleFavorite(id: number) {
    const index = favorites.value.indexOf(id)
    if (index === -1) {
      favorites.value.push(id)
    } else {
      favorites.value.splice(index, 1)
    }
    localStorage.setItem('pokemon-favorites', JSON.stringify(favorites.value))
  }

  return { favorites, isFavorite, favoriteCount, toggleFavorite }
})
