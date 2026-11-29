<script setup>
import { computed, ref } from 'vue'
import BookCard from '@/components/BookCard.vue'

const props = defineProps({ items: { type: Array, required: true } })
const index = ref(0)
const current = computed(() => props.items[index.value])

function next() {
  if (props.items.length) index.value = (index.value + 1) % props.items.length
}

function prev() {
  if (props.items.length) index.value = (index.value - 1 + props.items.length) % props.items.length
}
</script>

<template>
  <section
    class="carousel"
    aria-roledescription="carrousel"
    aria-label="Coups de cœur"
    tabindex="0"
    @keydown.left="prev"
    @keydown.right="next"
  >
    <button type="button" aria-label="Livre précédent" @click="prev">‹</button>
    <Transition name="slide" mode="out-in">
      <BookCard v-if="current" :key="current.id" :book="current" />
    </Transition>
    <button type="button" aria-label="Livre suivant" @click="next">›</button>
    <p class="sr-only" aria-live="polite">
      {{ current ? `Livre ${index + 1} sur ${items.length}` : 'Aucun livre' }}
    </p>
  </section>
</template>

<style scoped>
.carousel {
  display: grid;
  grid-template-columns: auto minmax(12rem, 18rem) auto;
  gap: var(--space-4);
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background: var(--color-surface);
  border-radius: var(--radius);
}

.carousel > button {
  width: 2.75rem;
  border: 2px solid var(--color-primary);
  border-radius: 50%;
  color: var(--color-primary);
  background: transparent;
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
}

.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>
