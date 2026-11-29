import { ref } from 'vue'

export function useBooks() {
  const books = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function load() {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`)
      if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`)
      books.value = await response.json()
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Une erreur est survenue.'
    } finally {
      loading.value = false
    }
  }

  return { books, loading, error, load }
}
