<script setup>
import NavDropdown from '@/components/NavDropdown.vue'
import { useFavoritesStore } from '@/stores/favorites'

const favorites = useFavoritesStore()
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="app-header__logo">
      <svg class="app-header__logo-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z" />
        <path d="M5 4.5A2.5 2.5 0 0 0 2.5 2H2v17h5.5A2.5 2.5 0 0 1 10 21.5V5a2.5 2.5 0 0 0-2.5-2.5H5Z" />
      </svg>
      <span>Biblio+</span>
    </RouterLink>
    <nav aria-label="Navigation principale">
      <ul class="app-header__nav">
        <li>
          <RouterLink to="/">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" /></svg>
            <span>Accueil</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/catalogue">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z" /><path d="M4 4.5A2.5 2.5 0 0 0 1.5 2H1v17h5.5A2.5 2.5 0 0 1 9 21.5V5a2.5 2.5 0 0 0-2.5-2.5H4Z" /></svg>
            <span>Catalogue</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/favoris">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.4-8.8 10.2-8.8 10.2S3.2 14.2 3.2 8.8A4.3 4.3 0 0 1 11 6.2a4.3 4.3 0 0 1 7.8 2.6Z" /></svg>
            <span>Favoris</span>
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
  box-shadow: 0 0.25rem 1rem rgb(12 57 42 / 12%);
}

.app-header__logo {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: var(--fs-300);
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.app-header__logo:hover {
  background: transparent;
  opacity: 0.9;
  transform: translateY(-1px);
}

.app-header__logo-icon {
  width: 1.6rem;
  height: 1.6rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.7;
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
  gap: 0.4rem;
  position: relative;
  padding: 0.45rem 0.35rem;
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
}

.app-header__nav > li > a::after {
  content: '';
  position: absolute;
  right: 0.35rem;
  bottom: 0.1rem;
  left: 0.35rem;
  height: 2px;
  border-radius: 999px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.2s ease;
}

.app-header__nav > li > a:hover {
  background: transparent;
  transform: translateY(-2px);
}

.app-header__nav > li > a:hover::after,
.app-header__nav > li > a.router-link-exact-active::after {
  transform: scaleX(1);
}

.app-header__nav > li > a.router-link-exact-active {
  font-weight: 700;
}

.app-header__nav svg {
  width: 1.1rem;
  height: 1.1rem;
  flex: 0 0 auto;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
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
  transition: transform 0.2s ease;
}

.app-header__nav a:hover .badge {
  transform: scale(1.08);
}

@media (max-width: 42rem) {
  .app-header {
    align-items: flex-start;
    flex-direction: column;
    padding: var(--space-4);
  }

  .app-header__nav {
    gap: var(--space-2);
  }
}
</style>
