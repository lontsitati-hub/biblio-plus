# Dossier de cadrage — Biblio+

## 1. Présentation du projet

Biblio+ est le site web d’une bibliothèque municipale. Le projet vise à améliorer l’expérience des usagers, à rendre les collections et les événements plus visibles et à proposer une interface utilisable par les personnes malvoyantes.

L’application sera réalisée progressivement avec Vue 3 et Vite. La première séance établit le périmètre, les maquettes, les données et le socle du projet. Les séances suivantes prévues par le support enrichiront ce socle avec les composants, le routage, les données asynchrones et les interactions.

## 2. Attentes

Le site doit permettre à un lecteur de découvrir la bibliothèque, de rechercher un livre par titre ou auteur, de consulter le catalogue et d’accéder à une page de contact. L’interface doit rendre visibles la disponibilité des livres et les informations utiles de la bibliothèque.

Le projet doit rester clair et évolutif : les besoins sont décrits dans un backlog priorisé, l’interface est validée par des wireframes et un prototype, puis le code est versionné et déployé automatiquement.

## 3. Contraintes

- Le projet suit le support de cours Vue.js et son découpage en séances.
- La pile prévue est Vue 3 avec Vite et JavaScript, sans TypeScript ni JSX.
- Vue Router, Pinia, Vitest, ESLint et Prettier sont installés selon la configuration de la Séance 1.
- Les données initiales sont stockées dans `public/data/books.json`.
- Le code est versionné avec Git et publié sur GitHub dans le dépôt `lontsitati-hub/biblio-plus`.
- Le déploiement cible Netlify avec `npm run build` et le répertoire `dist`.
- L’interface doit respecter les bases de l’accessibilité : HTML sémantique, textes alternatifs, contraste suffisant, navigation au clavier et focus visible.
- Chaque étape d’un TP doit être vérifiée avant de passer à la suivante.

## 4. Livrables

### Livrables de la Séance 1

- Ce dossier de cadrage.
- Un backlog priorisé comprenant au moins 10 user stories avec une priorité MoSCoW et un critère d’acceptation.
- Trois wireframes Figma et un prototype cliquable v1 reliant l’accueil, le catalogue et le contact.
- Un projet Vue 3 + Vite initialisé.
- Un jeu de données `public/data/books.json` comprenant 12 livres, leurs catégories, leurs années et leur disponibilité.
- Une page d’essai utilisant `ref`, `v-model`, `v-for` et `v-if`.
- Un dépôt Git avec des commits explicites et une règle de fallback SPA.

### Livrables prévus par la suite dans le support

Les livrables des séances suivantes seront réalisés uniquement lors des séances correspondantes : composants et intégration HTML/CSS, audit d’accessibilité, routage, catalogue complet, formulaire, favoris, carrousel, menu et modale de réservation.

## 5. Planning

| Séance | Durée | Résultat attendu |
| --- | ---: | --- |
| Séance 1 | 4 h | Cadrage, backlog, maquettes, projet Vue initialisé, données et page d’essai réactive |
| Séance 2 | 4 h | Composants réutilisables, intégration de l’accueil, CSS structuré et premier audit |
| Séance 3 | 4 h | Navigation, catalogue filtrable, page détail et formulaire de contact |
| Séance 4 | 4 h | État global, favoris, interactions accessibles, animations et réservation |

## 6. Méthodologie

Le travail suit la progression des travaux pratiques guidés. Chaque TP est réalisé par petites étapes : une action, une commande ou un extrait de code, puis un résultat attendu. En cas de résultat différent, l’étape est corrigée avant de continuer.

Le backlog est priorisé selon MoSCoW afin de sécuriser d’abord le périmètre indispensable. Les maquettes précèdent l’intégration pour valider la hiérarchie de l’information et les parcours principaux. Le code est organisé dans un dépôt Git avec des commits explicites par fonctionnalité. Après chaque fusion dans `main`, le projet est vérifié localement et le déploiement continu est contrôlé.

Les décisions d’interface sont vérifiées avec la maquette et, dans les séances prévues, avec Lighthouse, axe DevTools et une navigation complète au clavier. Cette méthode permet de limiter les écarts entre le besoin, la maquette et le code tout en conservant un historique de travail lisible.

## 7. Périmètre de la Séance 1

La séance en cours s’arrête à l’initialisation du projet, à la préparation des données et à la démonstration de la réactivité Vue. Les composants avancés, les routes applicatives, les stores et les interactions animées ne sont pas implémentés dans cette étape.
