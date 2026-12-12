# CinéVillage — Mini-projet 1WEBD

Application web de consultation de films utilisant OMDb. Réalisée en HTML, CSS et JavaScript natif avec modules ES.

**Dépôt GitHub :** https://github.com/alliancengoymuya-source/mini-projet-cinema.git

## Lancement

1. Ouvrir ce dossier dans Visual Studio Code.
2. Installer l'extension Live Server si nécessaire.
3. Clic droit sur `index.html` > Open with Live Server (ne pas ouvrir le fichier directement).
4. Obtenir et activer une clé OMDb sur https://www.omdbapi.com/apikey.aspx.
5. Saisir cette clé quand le site la demande. Le bouton Clé API permet de la modifier. La clé est conservée dans le localStorage du navigateur et n'est pas incluse dans le dépôt. L'évaluateur peut saisir sa propre clé.

## Fonctionnalités

- Accueil : trois films sélectionnés manuellement, résumés courts, chargement de films 2024 supplémentaires (recherche paginée sur le terme `the`, car OMDb n'a pas de catalogue de tendances).
- Recherche : résultats dynamiques à partir de deux caractères, sans rechargement, délai de 350 ms et pagination.
- Détails : affiche, titre, synopsis complet, genres, acteurs, notes, date DVD au format français si disponible.
- Messages de chargement et d'erreur ; affiche de remplacement si l'API ne fournit pas d'image.

Les titres et synopsis sont fournis dans leur langue par OMDb. Données : https://www.omdbapi.com/ (usage scolaire). Une connexion Internet et une clé active sont nécessaires.

## Vérifications à effectuer avant remise

- Vérifier les trois films de l'accueil et le bouton de chargement 2024.
- Rechercher `Transformers`, tester la pagination, puis modifier rapidement le texte et vérifier que la page ne recharge pas.
- Ouvrir les détails d'un résultat, vérifier les notes et la date DVD si renseignée par l'API.
- Compléter le lien GitHub et vérifier l'historique des branches et des commits.
- Garder le dépôt privé jusqu'à la date d'échéance Moodle, puis le rendre public selon la consigne.



-Recherche et details verifies par Sharon.
