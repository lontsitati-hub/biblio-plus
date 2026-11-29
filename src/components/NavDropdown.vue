<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <li class="nav__item" @mouseenter="open = true" @mouseleave="open = false">
    <button
      type="button"
      aria-haspopup="true"
      :aria-expanded="open"
      @click="open = !open"
      @keydown.esc="open = false"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.35 4.15a2.5 2.5 0 0 0 1.62 1.62L19.12 10l-4.15 1.35a2.5 2.5 0 0 0-1.62 1.62L12 17.12l-1.35-4.15a2.5 2.5 0 0 0-1.62-1.62L4.88 10l4.15-1.35a2.5 2.5 0 0 0 1.62-1.62L12 3Z" /><path d="m19 15 .55 1.7a1.5 1.5 0 0 0 .98.98l1.7.55-1.7.55a1.5 1.5 0 0 0-.98.98L19 17.46l-.55-1.7a1.5 1.5 0 0 0-.98-.98L15.77 15l1.7-.55a1.5 1.5 0 0 0 .98-.98L19 15Z" /></svg>
      <span>Services</span>
      <svg class="nav__chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <Transition name="fade">
      <ul v-if="open" class="nav__submenu">
        <li><RouterLink to="/catalogue" @click="open = false">Catalogue</RouterLink></li>
        <li><RouterLink to="/contact" @click="open = false">Contact</RouterLink></li>
      </ul>
    </Transition>
  </li>
</template>

<style scoped>
.nav__item {
  position: relative;
}

.nav__item > button {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0.45rem 0.35rem;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
  transition: transform 0.2s ease, color 0.2s ease;
}

.nav__item > button:hover {
  transform: translateY(-2px);
}

.nav__item > button svg {
  width: 1.1rem;
  height: 1.1rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.7;
  overflow: visible;
}

.nav__chevron {
  transition: transform 0.2s ease;
}

.nav__item > button[aria-expanded='true'] .nav__chevron {
  transform: rotate(180deg);
}

.nav__submenu {
  position: absolute;
  z-index: 2;
  top: 100%;
  left: 0;
  min-width: 10rem;
  margin: 0;
  padding: var(--space-2);
  list-style: none;
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: 0 0.25rem 1rem rgb(31 45 61 / 20%);
  border-radius: 0 0 var(--radius) var(--radius);
  transform-origin: top left;
}

.nav__submenu a {
  display: block;
  padding: var(--space-2);
  border-radius: 0.5rem;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.nav__submenu a:hover {
  background: color-mix(in srgb, var(--color-primary) 12%, transparent);
  transform: translateX(0.15rem);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-0.35rem) scale(0.98);
}
</style>
