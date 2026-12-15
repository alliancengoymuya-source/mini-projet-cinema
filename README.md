CinéVillage – Mini-projet 1WEBD

CinéVillage est un site web de consultation de films développé en HTML, CSS et JavaScript, utilisant les données de l’API OMDb.

Dépôt GitHub : https://github.com/alliancengoymuya-source/mini-projet-cinema.git

Lancement du projet

1. Ouvrir le dossier du projet dans Visual Studio Code.
2. Installer l’extension Live Server si nécessaire.
3. Faire un clic droit sur index.html et sélectionner « Open with Live Server ».
4. Obtenir une clé API sur https://www.omdbapi.com/apikey.aspx.
5. Saisir la clé API dans l’application.

La clé API est enregistrée dans le localStorage du navigateur.

Fonctionnalités

- Affichage de trois films tendances sur la page d’accueil.
- Chargement supplémentaire de films de 2024.
- Vérification de la disponibilité des affiches sur la page d’accueil.
- Recherche de films en temps réel, sans rechargement de la page.
- Chargement de résultats supplémentaires.
- Consultation des détails d’un film : titre, affiche, synopsis, genre et acteurs.
- Affichage des notes et de la date de sortie DVD au format français, lorsque ces informations sont disponibles.

Organisation du projet

- index.html : page d’accueil.
- search.html : page de recherche.
- movie.html : page de détails.
- js/index.js : gestion des films de l’accueil.
- js/search.js : gestion de la recherche.
- js/movie.js : affichage des détails.
- js/api.js : communication avec l’API OMDb.
- js/cartes.js : création des cartes de films.
- css/style.css : mise en forme du site.
- images/placeholder.svg : image de remplacement.

Technologies utilisées

- HTML5
- CSS3
- JavaScript
- API OMDb
- Git et GitHub
- Visual Studio Code et Live Server

Source des données

Les informations des films proviennent de l’API OMDb. Les titres et les synopsis sont affichés dans la langue fournie par cette API.

Une connexion Internet et une clé API valide sont nécessaires au fonctionnement du site.
