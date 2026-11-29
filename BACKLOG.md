# Backlog priorisé — Biblio+

Les priorités suivent la méthode MoSCoW : **Must** (indispensable), **Should** (important), **Could** (souhaitable) et **Won’t** (hors périmètre actuel).

| ID | User story | Priorité | Critère d’acceptation |
| --- | --- | --- | --- |
| US-01 | En tant que lecteur, je veux accéder à une page d’accueil claire afin de comprendre immédiatement les services de la bibliothèque. | Must | L’accueil affiche le nom de la bibliothèque, une présentation lisible et un accès visible au catalogue et au contact. |
| US-02 | En tant que lecteur, je veux rechercher un livre par titre ou auteur afin de savoir rapidement s’il m’intéresse. | Must | Une saisie dans le champ de recherche permet d’identifier les livres correspondant au titre ou à l’auteur. |
| US-03 | En tant que lecteur, je veux consulter le catalogue afin de parcourir les livres proposés. | Must | Le catalogue affiche les livres du fichier de données et indique leur disponibilité. |
| US-04 | En tant que lecteur, je veux connaître la disponibilité d’un livre afin de savoir s’il peut être emprunté. | Must | Chaque livre affiche explicitement « Disponible » ou « Emprunté ». |
| US-05 | En tant que lecteur, je veux consulter le détail d’un livre afin de lire ses informations avant de le choisir. | Must | Une page dédiée affiche le titre, l’auteur, la catégorie, l’année, le résumé et la disponibilité du livre demandé. |
| US-06 | En tant que lecteur, je veux contacter la bibliothèque afin de poser une question. | Must | La page Contact propose un formulaire avec nom, adresse e-mail et message, et affiche les erreurs lorsque les champs sont invalides. |
| US-07 | En tant que lecteur, je veux utiliser le site au clavier afin de naviguer sans souris. | Should | Les éléments interactifs sont atteignables avec Tab, activables au clavier et présentent un focus visible. |
| US-08 | En tant que personne malvoyante, je veux que les champs et les images soient correctement annoncés afin de comprendre l’interface avec une technologie d’assistance. | Should | Les champs possèdent un label associé, les images ont un texte alternatif pertinent et les messages d’erreur sont reliés aux champs. |
| US-09 | En tant que lecteur, je veux filtrer le catalogue par catégorie afin de réduire la liste affichée. | Should | La sélection d’une catégorie n’affiche que les livres de cette catégorie et réinitialise la pagination. |
| US-10 | En tant que lecteur, je veux trier et paginer le catalogue afin de trouver plus facilement un livre. | Should | Le tri par titre ou par année modifie l’ordre, et la pagination permet de passer d’une page de résultats à l’autre. |
| US-11 | En tant que lecteur, je veux enregistrer des livres en favoris afin de les retrouver plus tard. | Could | Un bouton permet d’ajouter ou de retirer un livre des favoris, et les favoris restent présents après actualisation. |
| US-12 | En tant que lecteur, je veux réserver un livre disponible afin de préparer son retrait à la bibliothèque. | Could | Le bouton de réservation est actif uniquement pour un livre disponible et une réservation valide affiche une confirmation. |
| US-13 | En tant que bibliothèque municipale, je veux connecter le site à un système de prêt réel afin de synchroniser les stocks en temps réel. | Won’t | Cette intégration ne fait pas partie du périmètre du projet pédagogique actuel ; les données restent dans `books.json`. |

## Priorisation de la Séance 1

Le périmètre **Must** est prioritaire : il doit être clarifié et représenté dans les wireframes avant l’intégration. Les éléments **Should** et **Could** sont planifiés dans les séances prévues par le support. L’élément **Won’t** est explicitement exclu afin d’éviter d’étendre le projet au-delà du cadre pédagogique.
