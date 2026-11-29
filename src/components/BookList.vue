<script setup>
import BookCard from './BookCard.vue'
import BaseButton from './BaseButton.vue'

defineProps({
  books: { type: Array, required: true },
  favorites: { type: Array, default: () => [] },
})

defineEmits(['toggle-favorite'])
</script>

<template>
  <ul class="book-list">
    <li v-for="book in books" :key="book.id">
      <BookCard
        :book="book"
        :favorite="favorites.includes(book.id)"
        @toggle-favorite="$emit('toggle-favorite', $event)"
      >
        <template #actions>
          <BaseButton variant="ghost" :to="{ name: 'book', params: { id: book.id } }">
            Voir le détail
          </BaseButton>
        </template>
      </BookCard>
    </li>
  </ul>
</template>

<style scoped>
.book-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  gap: var(--space-4);
  list-style: none;
  margin: 0;
  padding: 0;
}
</style>
