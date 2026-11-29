<script setup>
import NavDropdown from '@/components/NavDropdown.vue'
import { useFavoritesStore } from '@/stores/favorites'

const favorites = useFavoritesStore()
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="app-header__logo">
      <svg class="app-header__logo-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.5 5.25A2.25 2.25 0 0 1 6.75 3H19.5v16.5H7.25A2.75 2.75 0 0 0 4.5 22V5.25Z" />
        <path d="M4.5 5.25A2.25 2.25 0 0 0 2.25 3H1.5v16.5h5.75A2.25 2.25 0 0 1 9.5 21.75V5.25A2.25 2.25 0 0 0 7.25 3H4.5Z" />
        <path d="M13 7h3.5M13 10h3.5" />
      </svg>
      <span>Biblio+</span>
    </RouterLink>
    <nav aria-label="Navigation principale">
      <ul class="app-header__nav">
        <li>
          <RouterLink to="/">
            <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10.75 8.25-7a1.15 1.15 0 0 1 1.5 0l8.25 7" /><path d="M5.25 9.5v9.25A1.25 1.25 0 0 0 6.5 20h3.25v-5.5h4.5V20h3.25a1.25 1.25 0 0 0 1.25-1.25V9.5" /></svg>
            <span>Accueil</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/catalogue">
            <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.25 4.5A1.5 1.5 0 0 1 6.75 3H20v16.5H6.75a2.25 2.25 0 0 0-2.25 2.25V4.5Z" /><path d="M4.5 4.5A1.5 1.5 0 0 0 3 3h-.75v16.5H6.5a2.25 2.25 0 0 1 2.25 2.25V5.25A2.25 2.25 0 0 0 6.5 3H4.5Z" /><path d="M12 7h4.5M12 10h4.5" /></svg>
            <span>Catalogue</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/favoris">
            <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 8.61c0 5.44-8.84 10.79-8.84 10.79S3.16 14.05 3.16 8.61A4.61 4.61 0 0 1 12 6.42a4.61 4.61 0 0 1 8.84 2.19Z" /></svg>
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
  stroke-width: 1.7;
  overflow: visible;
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
