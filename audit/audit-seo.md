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

## 2. Anomalies constatées et corrections effectuées

### Anomalie 1 — Blocage de l'indexation

- **Priorité : P0**
- **Pages concernées :** les 6 pages.
- **Preuve :** Lighthouse affiche « Page is blocked from indexing ».
- **Cause identifiée :** `robots.txt` contenait `Disallow: /`, ce qui bloquait l'exploration de toutes les pages. La page d'accueil contenait également la directive `noindex, nofollow`.
- **Correction effectuée :** remplacement de `Disallow: /` par `Allow: /` dans `robots.txt`, suppression de la directive `noindex, nofollow` de la page d'accueil et ajout de l'URL du sitemap.
- **Preuve après correction :** consultation de `http://127.0.0.1:8080/robots.txt`. Le fichier autorise désormais l'exploration du site.

### Anomalie 2 — Catalogue invisible sans JavaScript

- **Priorité : P1**
- **Page concernée :** `bouquets.html`.
- **Preuve :** après désactivation de JavaScript dans Chrome DevTools et rechargement de la page, les produits du catalogue n'étaient plus visibles.
- **Cause identifiée :** `js/catalogue.js` chargeait les bouquets depuis `data/bouquets.json` et les ajoutait au HTML côté navigateur. Le contenu était donc absent du HTML initial.
- **Correction effectuée :** génération statique des filtres et des 12 fiches produits dans le HTML initial à partir de `data/bouquets.json`. Le JavaScript conserve le fonctionnement des filtres sans remplacer le contenu déjà affiché.
- **Résultat après correction :** CLS passé de 0,774 à 0,009 et Performance passée de 76 à 100 lors du dernier test Lighthouse.

### Anomalie 3 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `index.html`.
- **Preuve :** `<title>Accueil</title>`.
- **Problème :** le titre ne contenait ni le nom de la boutique, ni son activité, ni sa localisation.
- **Correction effectuée :** remplacement par `Fleuriste à Blois | Fleurs Roussel`.

### Anomalie 4 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `index.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présentait pas les services de la boutique ni sa localisation à Blois.
- **Correction effectuée :** rédaction d'une description unique présentant l'activité, les bouquets, la livraison et les ateliers floraux.

### Anomalie 5 — Canonical incorrect

- **Priorité : P1**
- **Page concernée :** `index.html`.
- **Preuve :** `<link rel="canonical" href="https://preprod.fleurs-roussel.fr/">`.
- **Problème :** l'URL canonique pointait vers le domaine de préproduction au lieu du domaine officiel.
- **Correction effectuée :** remplacement par `https://fleurs-roussel.fr/`.

### Anomalie 6 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `bouquets.html`.
- **Preuve :** `<title>Fleurs Roussel</title>`.
- **Problème :** le titre ne décrivait pas le contenu spécifique de la page consacrée aux bouquets.
- **Correction effectuée :** remplacement par `Bouquets de fleurs à Blois | Fleurs Roussel`.

### Anomalie 7 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `bouquets.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présentait ni le catalogue de bouquets ni les occasions proposées.
- **Correction effectuée :** rédaction d'une description unique présentant les bouquets artisanaux et les différentes occasions.

### Anomalie 8 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `livraison.html`.
- **Preuve :** `<title>Fleurs Roussel</title>`.
- **Problème :** le titre ne décrivait pas le service de livraison de fleurs.
- **Correction effectuée :** remplacement par `Livraison de fleurs à Blois | Fleurs Roussel`.

### Anomalie 9 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `livraison.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présentait ni les zones desservies, ni les tarifs, ni les délais de livraison.
- **Correction effectuée :** rédaction d'une description unique présentant les informations essentielles du service de livraison à Blois et dans les communes voisines.

### Anomalie 10 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `ateliers.html`.
- **Preuve :** `<title>Fleurs Roussel</title>`.
- **Problème :** le titre ne décrivait pas le contenu spécifique de la page consacrée aux ateliers floraux.
- **Correction effectuée :** remplacement par `Ateliers floraux à Blois | Fleurs Roussel`.

### Anomalie 11 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `ateliers.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présentait ni les ateliers de composition florale, ni les modalités de réservation.
- **Correction effectuée :** rédaction d'une description unique présentant les ateliers, leur fréquence, le nombre de places et les modalités de réservation.

### Anomalie 12 — Balise Title générique

- **Priorité : P1**
- **Page concernée :** `contact.html`.
- **Preuve :** `<title>Contact</title>`.
- **Problème :** le titre était trop générique et ne mentionnait ni le nom de la boutique ni sa localisation.
- **Correction effectuée :** remplacement par `Contact et adresse à Blois | Fleurs Roussel`.

### Anomalie 13 — Meta description générique

- **Priorité : P1**
- **Page concernée :** `contact.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description ne présentait pas les coordonnées ni l'adresse de la boutique à Blois.
- **Correction effectuée :** rédaction d'une description unique présentant l'adresse, les horaires et les moyens de contact.

### Anomalie 14 — Meta description générique

- **Priorité : P2**
- **Page concernée :** `mentions-legales.html`.
- **Preuve :** `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">`.
- **Problème :** la description était générique et ne précisait pas que cette page présentait les informations légales du site.
- **Correction effectuée :** rédaction d'une description unique indiquant clairement le contenu de la page.

### Anomalie 15 — Sitemap XML absent

- **Priorité : P1**
- **Pages concernées :** l'ensemble du site.
- **Preuve :** aucun fichier `sitemap.xml` n'apparaissait dans la liste des fichiers à la racine du projet.
- **Problème :** le site ne fournissait pas de sitemap pour aider les moteurs de recherche à découvrir ses pages.
- **Correction effectuée :** création du fichier `sitemap.xml` à la racine du projet, contenant les URL canoniques des six pages publiques.

### Anomalie 16 — Données structurées absentes

- **Priorité : P1**
- **Page concernée :** `index.html`.
- **Preuve :** absence de données structurées décrivant l'activité de la boutique dans le code initial.
- **Problème :** les moteurs de recherche ne disposaient pas de données structurées dédiées à l'activité de fleuriste.
- **Correction effectuée :** ajout de données structurées JSON-LD avec le type `Florist`, comprenant le nom, l'URL, l'image, le téléphone et l'adresse de la boutique.
- **Validation :** le test des résultats enrichis de Google détecte un élément Local Business valide. Le champ facultatif `priceRange` n'a pas été renseigné faute d'information vérifiée.

### Anomalie 17 — Aperçus de partage social incomplets

- **Priorité : P1**
- **Pages concernées :** les 6 pages.
- **Preuve :** l'aperçu Facebook signalé par la cliente affichait uniquement l'URL.
- **Problème :** les pages ne disposaient pas de métadonnées Open Graph complètes.
- **Correction effectuée :** ajout des propriétés Open Graph `og:title`, `og:description`, `og:image`, `og:url` et `og:type` dans les six pages.

### Anomalie 18 — Hiérarchie des titres à améliorer

- **Priorité : P2**
- **Pages concernées :** les pages présentant un titre de logo en H1 ou des niveaux de titres non adaptés.
- **Preuve :** inspection du code HTML et de la hiérarchie des titres.
- **Problème :** le titre du logo était utilisé comme H1 dans plusieurs pages, ce qui ne reflétait pas correctement la structure du contenu.
- **Correction effectuée :** remplacement du titre du logo par un élément `p` et organisation des titres principaux et secondaires avec des niveaux adaptés.

### Anomalie 19 — Textes alternatifs et descriptions des bouquets absents

- **Priorité : P1**
- **Page concernée :** `bouquets.html`.
- **Preuve :** les champs `description` et `alt` étaient vides dans `data/bouquets.json`.
- **Problème :** les fiches produits ne disposaient pas de descriptions textuelles et les images n'avaient pas de textes alternatifs pertinents.
- **Correction effectuée :** rédaction des descriptions et des textes alternatifs à partir des notes disponibles dans `data/bouquets.json`, avec vérification de leur exactitude avant publication.

### Anomalie 20 — Coordonnées téléphoniques à harmoniser

- **Priorité : P2**
- **Page concernée :** `contact.html`.
- **Preuve :** différence entre le numéro affiché et le numéro utilisé dans le lien téléphonique.
- **Problème :** cette incohérence pouvait empêcher certains visiteurs d'appeler correctement la boutique.
- **Correction effectuée :** harmonisation du numéro affiché et correction des liens `tel:`.

## 3. Résultats Lighthouse après corrections

Les tests Lighthouse ont été relancés sur les six pages avec les catégories Performance, Accessibility et SEO.

| Page | Performance avant | Performance après | Accessibility avant | Accessibility après | SEO avant | SEO après |
|---|---:|---:|---:|---:|---:|---:|
| Accueil | 81 | 81 | 91 | 100 | 61 | 100 |
| Bouquets | 79 | 100 | 98 | 98 | 66 | 100 |
| Livraison | 100 | 100 | 98 | 100 | 66 | 100 |
| Ateliers | 100 | 100 | 100 | 100 | 66 | 100 |
| Contact | 100 | 100 | 100 | 100 | 66 | 100 |
| Mentions légales | 100 | 100 | 100 | 100 | 66 | 100 |

### Vérification complémentaire — Page Bouquets

Après la génération statique du catalogue :

- Performance : 100/100.
- Accessibility : 98/100.
- SEO : 100/100.
- CLS : 0,009.

Le problème de déplacement de mise en page a donc été corrigé.

Un avertissement Lighthouse concernant l'ordre hiérarchique des titres reste présent sur cette page et doit être vérifié.

### Bilan

Le score SEO atteint 100/100 sur les six pages testées. L'objectif SEO du projet est donc atteint selon les contrôles Lighthouse.

Les scores d'accessibilité sont stables ou en progression par rapport aux mesures initiales.

Le score Performance de la page Bouquets est passé de 79 à 100 après la correction du chargement du catalogue. La page d'accueil conserve un score Performance de 81, sans régression par rapport à la mesure initiale.

Les rapports Lighthouse avant et après corrections sont enregistrés dans le dossier `audit/`. Le rapport final de la page Bouquets est enregistré dans `audit/lighthouse-bouquets-final.html`.