# Traqueur de vols

Application web client permettant d'explorer et de suivre le trafic aérien en temps réel à partir de l'API OpenSky Network.

## Fonctionnalités principales
- Affichage des avions sur une carte interactive avec rafraîchissement automatique
- Fiche détaillée par avion sélectionné
- Recherche par indicatif, filtres (altitude, vitesse, direction) et zone personnalisée
- Suivi d'un avion (trajectoire) et gestion des favoris (localStorage)
- Comparaison d'avions et statistiques de la zone

## Technologies et API
- HTML5, CSS3, JavaScript natif
- API : [OpenSky Network REST API](https://openskynetwork.github.io/opensky-api/rest.html)

## Éxécution du projet
Lancer un serveur local à la racine du projet (ex. extension Live Server dans VS Code), puis ouvrir `index.html` dans le navigateur.

## Structure du projet
```
traqueur-de-vols/
├── index.html          # Structure de la page
├── README.md           # Documentation du projet
├── css/
│   └── style.css       # Style de la page
└── js/
    ├── main.js         # Point d'entrée et événements globaux
    ├── api.js          # Appels à l'API OpenSky
    ├── models.js       # Classe/objet Avion et fonctions de conversion
    ├── map.js          # Gestion de la carte
    ├── ui.js           # Manipulation du DOM
    ├── filters.js      # Recherche, filtres et validation des formulaires
    └── storage.js      # Sauvegarde et lecture des favoris (localStorage)