<script setup>
import { computed, onMounted } from 'vue'
import BookList from '@/components/BookList.vue'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'

const { books, loading, load } = useBooks()
const favorites = useFavoritesStore()
const list = computed(() => books.value.filter((book) => favorites.has(book.id)))

onMounted(load)
</script>

<template>
  <div class="page">
    <h1>Favoris</h1>
    <p v-if="loading" role="status">Chargement…</p>
    <p v-else-if="!list.length">Aucun favori pour le moment.</p>
    <BookList
      v-else
      :books="list"
      :favorites="favorites.ids"
      @toggle-favorite="favorites.toggle"
    />
  </div>
</template>
