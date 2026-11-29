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
      Services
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
  color: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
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
}

.nav__submenu a {
  display: block;
  padding: var(--space-2);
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
