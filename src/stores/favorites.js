import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const KEY = 'biblio:favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const stored = localStorage.getItem(KEY)
  const ids = ref(stored ? JSON.parse(stored) : [])
  const count = computed(() => ids.value.length)
  const has = (id) => ids.value.includes(id)

  function toggle(id) {
    ids.value = has(id) ? ids.value.filter((item) => item !== id) : [...ids.value, id]
  }

  watch(ids, (value) => localStorage.setItem(KEY, JSON.stringify(value)), { deep: true })

  return { ids, count, has, toggle }
})
