# Audit SEO — Fleurs Roussel

## 1. Relevés Lighthouse avant corrections

| Page | Performance | Accessibilité | SEO |
|---|---:|---:|---:|
| Accueil | 81 | 91 | 61 |
| Bouquets | 79 | 98 | 66 |
| Livraison | 100 | 98 | 66 |
| Ateliers | 100 | 100 | 66 |
| Contact | 100 | 100 | 66 |
| Mentions légales | 100 | 100 | 66 |

## 2. Anomalies constatées

### Anomalie 1 — Blocage de l'indexation

- **Priorité : P0**
- **Pages concernées :** les 6 pages.
- **Preuve :** Lighthouse affiche « Page is blocked from indexing ».
- **Cause identifiée :** `robots.txt` contient `Disallow: /` et la page d'accueil contient `meta robots noindex, nofollow`.
- **Correction prévue :** autoriser l'exploration du site et supprimer les directives empêchant l'indexation des pages publiques.
- **Preuve complémentaire :** consultation de `http://127.0.0.1:8080/robots.txt`. Le fichier contient `Disallow: /`, ce qui interdit l'exploration de toutes les pages du site.
### Anomalie 2 — Catalogue invisible sans JavaScript

- **Priorité : P1**
- **Page concernée :** `bouquets.html`.
- **Preuve :** après désactivation de JavaScript dans Chrome DevTools et rechargement de la page, les produits du catalogue ne sont plus visibles.
- **Cause identifiée :** `js/catalogue.js` charge les bouquets depuis `data/bouquets.json` et les ajoute au HTML côté navigateur.
- **Correction prévue :** rendre le contenu des bouquets accessible dans le HTML initial, notamment via une génération statique ou un rendu côté serveur.

### Anomalie 3 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `index.html`.
- **Preuve :** `<title>Accueil</title>`.
- **Problème :** le titre ne contient ni le nom de la boutique, ni son activité, ni sa localisation.
- **Correction prévue :** rédiger un titre unique, descriptif et ciblé sur les recherches locales.

### Anomalie 4 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `index.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présente pas les services de la boutique ni sa localisation à Blois.
- **Correction prévue :** rédiger une description unique qui présente l'activité, les services et la localisation.

### Anomalie 5 — Canonical incorrect

- **Priorité : P1**
- **Page concernée :** `index.html`.
- **Preuve :** `<link rel="canonical" href="https://preprod.fleurs-roussel.fr/">`.
- **Problème :** l'URL canonique pointe vers le domaine de préproduction au lieu du domaine officiel.
- **Correction prévue :** remplacer l'URL par `https://fleurs-roussel.fr/`.

### Anomalie 6 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `bouquets.html`.
- **Preuve :** `<title>Fleurs Roussel</title>`.
- **Problème :** le titre ne décrit pas le contenu spécifique de la page consacrée aux bouquets.
- **Correction prévue :** rédiger un titre unique contenant le sujet de la page et la localisation.

### Anomalie 7 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `bouquets.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présente ni le catalogue de bouquets ni les occasions proposées.
- **Correction prévue :** rédiger une description unique présentant les bouquets et leurs occasions.

### Anomalie 8 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `livraison.html`.
- **Preuve :** `<title>Fleurs Roussel</title>`.
- **Problème :** le titre ne décrit pas le service de livraison de fleurs.
- **Correction prévue :** rédiger un titre unique ciblant la livraison de fleurs à Blois.

### Anomalie 9 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `livraison.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présente ni les zones desservies, ni les tarifs, ni les délais de livraison.
- **Correction prévue :** rédiger une description unique présentant les informations essentielles du service de livraison.

### Anomalie 10 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `ateliers.html`.
- **Preuve :** `<title>Fleurs Roussel</title>`.
- **Problème :** le titre ne décrit pas le contenu spécifique de la page consacrée aux ateliers floraux.
- **Correction prévue :** rédiger un titre unique ciblant les ateliers floraux à Blois.

### Anomalie 11 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `ateliers.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présente ni les ateliers de composition florale, ni les modalités de réservation.
- **Correction prévue :** rédiger une description unique présentant les ateliers et les informations utiles pour réserver.

### Anomalie 12 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `contact.html`.
- **Preuve :** `<title>Contact</title>`.
- **Problème :** le titre est trop générique et ne mentionne ni le nom de la boutique ni sa localisation.
- **Correction prévue :** rédiger un titre unique incluant Fleurs Roussel et Blois.

### Anomalie 13 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `contact.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présente pas les coordonnées ni l'adresse de la boutique à Blois.
- **Correction prévue :** rédiger une description unique présentant l'adresse et les moyens de contact.

### Anomalie 14 — Meta description générique

- **Priorité : P2**
- **Page concernée :** `mentions-legales.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description est générique et ne précise pas que cette page présente les informations légales du site.
- **Correction prévue :** rédiger une description unique indiquant clairement le contenu de la page.

### Anomalie 15 — Sitemap XML absent

- **Priorité : P1**
- **Pages concernées :** l'ensemble du site.
- **Preuve :** aucun fichier `sitemap.xml` n'apparaît dans la liste des fichiers à la racine du projet.
- **Problème :** le site ne fournit pas de sitemap pour aider les moteurs de recherche à découvrir ses pages.
- **Correction prévue :** créer un fichier `sitemap.xml` contenant les URL canoniques des pages publiques du site.
