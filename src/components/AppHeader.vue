<script setup>
import NavDropdown from '@/components/NavDropdown.vue'
import { useFavoritesStore } from '@/stores/favorites'

const favorites = useFavoritesStore()
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="app-header__logo">Biblio+</RouterLink>
    <nav aria-label="Navigation principale">
      <ul class="app-header__nav">
        <li><RouterLink to="/">Accueil</RouterLink></li>
        <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
        <li>
          <RouterLink to="/favoris">
            Favoris
            <span class="badge" aria-label="nombre de favoris">{{ favorites.count }}</span>
          </RouterLink>
        </li>
        <NavDropdown />
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-6);
  background: var(--color-primary);
  color: var(--color-primary-contrast);
}

.app-header__logo {
  font-size: var(--fs-300);
  font-weight: 700;
  text-decoration: none;
}

.app-header__nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
}

.app-header__nav > li > a {
  display: inline-flex;
  align-items: center;
  color: inherit;
  text-decoration: none;
}

.app-header__nav a.router-link-active {
  font-weight: 700;
  border-bottom: 2px solid currentColor;
}

.badge {
  display: inline-grid;
  place-items: center;
  min-width: 1.5rem;
  min-height: 1.5rem;
  margin-left: 0.25rem;
  padding: 0 0.25rem;
  border-radius: 999px;
  color: var(--color-primary);
  background: var(--color-primary-contrast);
  font-size: 0.8rem;
}
</style>
