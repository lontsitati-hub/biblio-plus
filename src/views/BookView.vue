<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import { useBooks } from '@/composables/useBooks'
import { useReservationsStore } from '@/stores/reservations'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()
const { books, loading, load } = useBooks()
const reservations = useReservationsStore()
const book = computed(() => books.value.find((item) => item.id === Number(props.id)))
const open = ref(false)
const confirmed = ref(false)
const form = reactive({ name: '', email: '', date: '' })

const valid = computed(
  () =>
    form.name.trim().length >= 2 &&
    /^\S+@\S+\.\S+$/.test(form.email) &&
    Boolean(form.date),
)

function submit() {
  if (!book.value || !book.value.available || !valid.value) return
  reservations.add({ bookId: book.value.id, name: form.name, email: form.email, date: form.date })
  open.value = false
  confirmed.value = true
}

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
        <div class="book-view__actions">
          <BaseButton :disabled="!book.available" @click="open = true">Réserver</BaseButton>
          <BaseButton variant="ghost" to="/catalogue">Retour au catalogue</BaseButton>
        </div>
        <p v-if="confirmed" role="status">Votre réservation a bien été enregistrée.</p>
      </div>
    </article>

    <BaseModal :open="open" title="Réserver ce livre" @close="open = false">
      <form @submit.prevent="submit">
        <label>
          Nom
          <input v-model="form.name" required minlength="2" />
        </label>
        <label>
          Adresse e-mail
          <input v-model="form.email" type="email" required />
        </label>
        <label>
          Date de retrait
          <input v-model="form.date" type="date" required />
        </label>
        <BaseButton type="submit" :disabled="!valid">Confirmer</BaseButton>
      </form>
    </BaseModal>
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

.book-view__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

@media (max-width: 44rem) {
  .book-view__content {
    grid-template-columns: 1fr;
  }
}
</style>
