<script setup>
import { nextTick, ref, watch } from 'vue'

const emit = defineEmits(['close'])
const dialog = ref(null)

const props = defineProps({ open: Boolean, title: { type: String, required: true } })
watch(
  () => props.open,
  async (open) => {
    if (open) {
      await nextTick()
      dialog.value?.focus()
    }
  },
)
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="modal" @click.self="emit('close')" @keydown.esc="emit('close')">
        <div
          ref="dialog"
          class="modal__dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          tabindex="-1"
        >
          <h2 id="modal-title">{{ title }}</h2>
          <slot />
          <button type="button" @click="emit('close')">Fermer</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.modal {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: grid;
  place-items: center;
  padding: var(--space-4);
  background: rgb(31 45 61 / 55%);
}

.modal__dialog {
  width: min(100%, 32rem);
  max-height: 90vh;
  overflow: auto;
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius);
}

.modal__dialog form {
  display: grid;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

.modal__dialog label {
  display: grid;
  gap: var(--space-2);
  font-weight: 700;
}

.modal__dialog input {
  width: 100%;
  padding: 0.65rem;
  border: 2px solid #aab6bf;
  border-radius: 0.5rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
