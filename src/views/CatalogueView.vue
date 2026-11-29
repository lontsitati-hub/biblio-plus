<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BookList from '@/components/BookList.vue'
import SearchBar from '@/components/SearchBar.vue'
import { useBooks } from '@/composables/useBooks'
import { useDebounce } from '@/composables/useDebounce'
import { useFavoritesStore } from '@/stores/favorites'

const { books, loading, error, load } = useBooks()
const rawQuery = ref('')
const query = useDebounce(rawQuery, 300)
const category = ref('')
const sort = ref('title')
const page = ref(1)
const PER_PAGE = 8
const favorites = useFavoritesStore()

const filtered = computed(() => {
  const normalizedQuery = query.value.trim().toLowerCase()

  return books.value
    .filter((book) => !category.value || book.category === category.value)
    .filter((book) => `${book.title} ${book.author}`.toLowerCase().includes(normalizedQuery))
    .slice()
    .sort((a, b) => {
      const left = a[sort.value]
      const right = b[sort.value]
      return left > right ? 1 : left < right ? -1 : 0
    })
})

const categories = computed(() => [...new Set(books.value.map((book) => book.category))])
const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / PER_PAGE)))
const visible = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE),
)

watch([query, category, sort], () => {
  page.value = 1
})

onMounted(load)
</script>

<template>
  <div class="page catalogue-view">
    <h1>Catalogue</h1>

    <p v-if="loading" role="status">Chargement…</p>
    <div v-else-if="error" role="alert" class="catalogue-view__error">
      <p>{{ error }}</p>
      <BaseButton type="button" @click="load">Réessayer</BaseButton>
    </div>

    <template v-else>
      <section class="catalogue-view__controls" aria-label="Filtres du catalogue">
        <SearchBar v-model="rawQuery" />
        <label>
          Catégorie
          <select v-model="category">
            <option value="">Toutes</option>
            <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
        <label>
          Trier par
          <select v-model="sort">
            <option value="title">Titre</option>
            <option value="year">Année</option>
          </select>
        </label>
      </section>

      <p v-if="!filtered.length">Aucun résultat.</p>
      <BookList
        v-else
        :books="visible"
        :favorites="favorites.ids"
        @toggle-favorite="favorites.toggle"
      />

      <nav v-if="filtered.length" aria-label="Pagination" class="catalogue-view__pagination">
        <button type="button" :disabled="page === 1" @click="page--">Précédent</button>
        <span>Page {{ page }} / {{ pageCount }}</span>
        <button type="button" :disabled="page === pageCount" @click="page++">Suivant</button>
      </nav>
    </template>
  </div>
</template>

<style scoped>
.catalogue-view {
  display: grid;
  gap: var(--space-6);
}

.catalogue-view__controls {
  display: grid;
  grid-template-columns: minmax(12rem, 2fr) repeat(2, minmax(9rem, 1fr));
  gap: var(--space-4);
  align-items: end;
  padding: var(--space-4);
  background: var(--color-surface);
  border-radius: var(--radius);
}

.catalogue-view__controls label {
  display: grid;
  gap: var(--space-2);
  font-weight: 700;
}

.catalogue-view__controls select {
  min-height: 2.75rem;
  padding: 0.5rem;
  border: 2px solid #aab6bf;
  border-radius: 0.5rem;
  background: var(--color-surface);
}

.catalogue-view__pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-4);
}

.catalogue-view__pagination button {
  padding: 0.5rem 1rem;
}

@media (max-width: 44rem) {
  .catalogue-view__controls {
    grid-template-columns: 1fr;
  }
}
</style>
