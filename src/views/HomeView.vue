<script setup>
import { computed, onMounted, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BookCarousel from '@/components/BookCarousel.vue'
import BookList from '@/components/BookList.vue'
import SearchBar from '@/components/SearchBar.vue'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'

const query = ref('')
const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()

const featured = computed(() =>
  books.value.filter((book) =>
    `${book.title} ${book.author}`.toLowerCase().includes(query.value.trim().toLowerCase()),
  ),
)

onMounted(load)
</script>

<template>
  <div class="page home-view">
    <section class="home-view__intro" aria-labelledby="home-title">
      <p class="home-view__eyebrow">Bibliothèque municipale</p>
      <h1 id="home-title">Trouvez votre prochaine lecture</h1>
      <p>Explorez notre catalogue et découvrez les livres disponibles près de chez vous.</p>
      <BaseButton to="/catalogue">Voir le catalogue</BaseButton>
    </section>

    <section aria-labelledby="search-title">
      <h2 id="search-title">Rechercher un livre</h2>
      <SearchBar v-model="query" />
    </section>

    <p v-if="loading" role="status">Chargement…</p>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <template v-else>
      <section aria-labelledby="carousel-title">
        <h2 id="carousel-title">Coups de cœur</h2>
        <BookCarousel :items="books.slice(0, 5)" />
      </section>
      <section aria-labelledby="results-title">
        <h2 id="results-title">Résultats</h2>
        <BookList
          :books="featured.slice(0, 6)"
          :favorites="favorites.ids"
          @toggle-favorite="favorites.toggle"
        />
      </section>
    </template>
  </div>
</template>

<style scoped>
.home-view {
  display: grid;
  gap: var(--space-8);
}

.home-view__intro {
  padding: var(--space-8);
  background: var(--color-surface);
  border-radius: var(--radius);
}

.home-view__eyebrow {
  margin: 0;
  color: var(--color-primary);
  font-weight: 700;
}

.home-view h1 {
  max-width: 40rem;
  font-size: clamp(2rem, 5vw, 3.5rem);
}

.home-view h2 {
  margin-bottom: var(--space-4);
}
</style>
