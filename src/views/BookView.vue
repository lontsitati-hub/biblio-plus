<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import { useBooks } from '@/composables/useBooks'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()
const { books, loading, load } = useBooks()
const book = computed(() => books.value.find((item) => item.id === Number(props.id)))

onMounted(async () => {
  await load()
  if (!book.value) router.replace({ name: 'not-found' })
})
</script>

<template>
  <div class="page book-view">
    <p v-if="loading" role="status">Chargement…</p>
    <article v-else-if="book" class="book-view__content">
      <img :src="book.cover" :alt="`Couverture de ${book.title}`" width="300" height="450" />
      <div>
        <p>{{ book.category }} · {{ book.year }}</p>
        <h1>{{ book.title }}</h1>
        <p class="book-view__author">{{ book.author }}</p>
        <p>{{ book.summary }}</p>
        <p :class="{ 'book-view__unavailable': !book.available }">
          {{ book.available ? 'Disponible' : 'Emprunté' }}
        </p>
        <BaseButton variant="ghost" to="/catalogue">Retour au catalogue</BaseButton>
      </div>
    </article>
  </div>
</template>

<style scoped>
.book-view__content {
  display: grid;
  grid-template-columns: minmax(12rem, 18rem) 1fr;
  gap: var(--space-8);
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius);
}

.book-view__content img {
  width: 100%;
  border-radius: var(--radius);
}

.book-view__author {
  font-size: var(--fs-300);
}

.book-view__unavailable {
  color: var(--color-danger);
}

@media (max-width: 44rem) {
  .book-view__content {
    grid-template-columns: 1fr;
  }
}
</style>
