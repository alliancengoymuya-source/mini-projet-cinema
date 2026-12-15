# CinéVillage — Mini-projet 1WEBD

Site de consultation de films en HTML, CSS et JavaScript natif utilisant OMDb.

**Dépôt GitHub : https://github.com/alliancengoymuya-source/mini-projet-cinema.git

## Lancement

1. Ouvrir le dossier CinéVillage dans VS Code.
2. Installer Live Server si nécessaire.
3. Clic droit sur `index.html` > Open with Live Server.
4. Demander et activer une clé sur https://www.omdbapi.com/apikey.aspx.
5. Saisir la clé lorsque le site la demande, ou utiliser le bouton Clé API.

La clé est enregistrée dans le localStorage du navigateur, pas dans Git. Elle reste accessible dans le navigateur : ce fonctionnement est destiné à ce TP local, pas à un service public sécurisé.

## Fonctionnalités

- Accueil : trois films sélectionnés dans `js/index.js`, affiches, titres, résumés courts, liens vers les détails. Le bouton supplémentaire charge des films de 2024 par pages en recherchant `the`, car OMDb exige un terme de recherche.
- Recherche : à partir de deux caractères, sans recharger la page ; bouton de pagination.
- Détails : titre, affiche, synopsis complet, genre, acteurs, notes et date DVD en français lorsqu'elle est disponible.
- Les titres et synopsis restent dans la langue fournie par OMDb.

## Organisation du code

- `js/api.js` : requêtes HTTP et clé API.
- `js/cartes.js` : fonctions communes pour afficher les cartes et les affiches.
- `js/index.js`, `js/search.js`, `js/movie.js` : un fichier JavaScript par page.
- `css/style.css` : feuille de style commune.

## Git et rendu

Créer un dépôt privé, puis travailler avec des branches par fonctionnalité (par exemple `accueil`, `recherche`, `details`) et des commits descriptifs, en fonction du travail réellement réalisé. Fusionner les branches après vérification. Renseigner le vrai lien GitHub ci-dessus. Garder le dépôt privé jusqu'à l'échéance Moodle, puis le rendre public conformément au sujet. Remettre une archive ZIP sur Moodle.

## Tests avant le rendu

Avec une clé active, vérifier les films de l'accueil, le chargement de films 2024, une recherche comme Transformers, la pagination, les changements rapides de recherche, les liens de détails et les bonus. Les données manquantes sont signalées. Une connexion Internet est nécessaire.


