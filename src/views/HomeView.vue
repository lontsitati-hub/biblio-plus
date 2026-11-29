<script setup>
import { computed, onMounted, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BookList from '@/components/BookList.vue'
import SearchBar from '@/components/SearchBar.vue'
import { useBooks } from '@/composables/useBooks'

const query = ref('')
const { books, loading, error, load } = useBooks()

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
    <section v-else aria-labelledby="featured-title">
      <h2 id="featured-title">Coups de cœur</h2>
      <BookList :books="featured.slice(0, 6)" />
    </section>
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
