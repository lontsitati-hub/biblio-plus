<script setup>
import { computed, reactive, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'

const form = reactive({ name: '', email: '', message: '' })
const touched = reactive({ name: false, email: false, message: false })
const sent = ref(false)

const errors = computed(() => ({
  name: form.name.trim().length < 2 ? 'Votre nom est requis.' : '',
  email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Adresse e-mail invalide.',
  message: form.message.trim().length < 10 ? '10 caractères minimum.' : '',
}))

const isValid = computed(() => Object.values(errors.value).every((message) => !message))

function submit() {
  Object.keys(touched).forEach((key) => {
    touched[key] = true
  })
  if (!isValid.value) return
  sent.value = true
}
</script>

<template>
  <div class="page contact-view">
    <h1>Contact</h1>
    <p v-if="sent" role="status">Merci, votre message a bien été envoyé.</p>
    <form v-else novalidate @submit.prevent="submit">
      <div class="field">
        <label for="name">Nom</label>
        <input
          id="name"
          v-model="form.name"
          @blur="touched.name = true"
          :aria-invalid="touched.name && !!errors.name"
          aria-describedby="name-err"
        />
        <p v-if="touched.name && errors.name" id="name-err" class="field__error">
          {{ errors.name }}
        </p>
      </div>

      <div class="field">
        <label for="email">Adresse e-mail</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          @blur="touched.email = true"
          :aria-invalid="touched.email && !!errors.email"
          aria-describedby="email-err"
        />
        <p v-if="touched.email && errors.email" id="email-err" class="field__error">
          {{ errors.email }}
        </p>
      </div>

      <div class="field">
        <label for="message">Message</label>
        <textarea
          id="message"
          v-model="form.message"
          rows="6"
          @blur="touched.message = true"
          :aria-invalid="touched.message && !!errors.message"
          aria-describedby="message-err"
        />
        <p v-if="touched.message && errors.message" id="message-err" class="field__error">
          {{ errors.message }}
        </p>
      </div>

      <BaseButton type="submit">Envoyer</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.contact-view form {
  max-width: 42rem;
  display: grid;
  gap: var(--space-6);
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius);
}

.field {
  display: grid;
  gap: var(--space-2);
}

.field label {
  font-weight: 700;
}

.field input,
.field textarea {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #aab6bf;
  border-radius: 0.5rem;
}

.field input[aria-invalid='true'],
.field textarea[aria-invalid='true'] {
  border-color: var(--color-danger);
}

.field__error {
  margin: 0;
  color: var(--color-danger);
}
</style>
