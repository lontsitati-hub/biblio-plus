<template>
  <footer class="app-footer">
    <p>Bibliothèque municipale — ouvert du mardi au samedi</p>
    <RouterLink to="/contact">Nous contacter</RouterLink>
  </footer>
</template>

<style scoped>
.app-footer {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
  padding: var(--space-6);
  background: var(--color-surface);
  border-top: 1px solid #d9e0e5;
}
</style>
