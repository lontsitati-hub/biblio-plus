<script setup>
const model = defineModel({ type: String, default: '' })
</script>

<template>
  <form class="search" role="search" @submit.prevent>
    <label for="q" class="sr-only">Rechercher un livre</label>
    <input id="q" v-model="model" type="search" placeholder="Titre, auteur…" />
  </form>
</template>

<style scoped>
.search input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #aab6bf;
  border-radius: var(--radius);
  background: var(--color-surface);
}
</style>
