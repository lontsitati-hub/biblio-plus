<script setup>
defineProps({
  book: { type: Object, required: true },
  favorite: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-favorite'])
</script>

<template>
  <article class="book-card">
    <img
      class="book-card__cover"
      :src="book.cover"
      width="200"
      height="300"
      :alt="`Couverture de ${book.title}`"
      loading="lazy"
    />
    <div class="book-card__body">
      <h3 class="book-card__title">{{ book.title }}</h3>
      <p class="book-card__author">{{ book.author }}</p>
      <p
        class="book-card__status"
        :class="{ 'book-card__status--off': !book.available }"
      >
        {{ book.available ? 'Disponible' : 'Emprunté' }}
      </p>
      <button
        class="book-card__fav"
        type="button"
        :aria-pressed="favorite"
        @click="emit('toggle-favorite', book.id)"
      >
        {{ favorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
      </button>
      <slot name="actions" />
    </div>
  </article>
</template>

<style scoped>
.book-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: 0 0.25rem 1rem rgb(31 45 61 / 10%);
}

.book-card__cover {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  background: #d9e0e5;
}

.book-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
}

.book-card__title {
  margin: 0;
  font-size: var(--fs-300);
}

.book-card__author,
.book-card__status {
  margin: 0;
}

.book-card__status--off {
  color: var(--color-danger);
}

.book-card__fav {
  margin-top: auto;
  padding: 0.5rem;
  color: var(--color-primary);
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 0.5rem;
  cursor: pointer;
}
</style>
