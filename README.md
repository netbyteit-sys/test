# Écran Bazooka - Rattrapage Unitaire

## Description

Cette fonctionnalité ajoute une nouvelle page "Rattrapage unitaire" dans l'onglet "modifs unitaires" permettant de rechercher et modifier des objets en base de données.

## Fonctionnalités

- Affichage conditionnel selon la permission `ADMIN_UPDATE`
- Recherche d'objets par type (Personne, Service, Compte de facturation, Mandat) et ID
- Formulaires pré-remplis avec les données existantes
- Validation avec confirmation avant enregistrement
- Vérification des permissions avant chaque action

## Structure des fichiers

```
src/
├── components/
│   ├── ModifsUnitaires.vue          # Composant principal avec les onglets
│   ├── RattrapageUnitaire.vue       # Page de rattrapage unitaire
│   └── forms/
│       ├── PersonneForm.vue         # Formulaire pour Personne
│       ├── ServiceForm.vue           # Formulaire pour Service
│       ├── CompteFacturationForm.vue # Formulaire pour Compte Facturation
│       └── MandatForm.vue           # Formulaire pour Mandat
└── services/
    └── rattrapageService.js         # Service API pour les appels backend
```

## Intégration

### 1. Installation des dépendances

Assurez-vous d'avoir Element UI installé pour Vue.js 2 :

```bash
npm install element-ui
```

### 2. Configuration du store Vuex

Le composant utilise `this.$store.getters.hasPermission('ADMIN_UPDATE')` pour vérifier les permissions. 

Assurez-vous que votre store Vuex expose cette méthode. Un exemple est fourni dans `src/store/modules/permissions.js`.

### 3. Configuration des routes API

Les endpoints attendus sont :
- `GET /api/rattrapage/{collection}/{id}` - Pour rechercher un objet
- `PUT /api/rattrapage/{collection}/{id}` - Pour mettre à jour un objet

Où `{collection}` peut être :
- `personnes`
- `services`
- `comptesFacturation`
- `mandats`

### 4. Variables d'environnement

Définissez `VUE_APP_API_BASE_URL` dans votre fichier `.env` si nécessaire, sinon l'API utilisera `/api` par défaut.

## Utilisation

1. L'utilisateur sélectionne le type d'objet dans le menu déroulant
2. Il saisit l'ID de l'objet à modifier
3. Il clique sur "Rechercher" pour charger les données
4. Le formulaire s'affiche avec les données pré-remplies
5. L'utilisateur modifie les champs souhaités
6. Il clique sur "Valider" et confirme la modification
7. Les modifications sont enregistrées en base

## Champs des formulaires

### Personne
- idPersonne (non modifiable)
- personneMorale (flag)
- dateCreation
- masque (flag)
- idFoncRL

### Service
- idCompteService (non modifiable)
- idParc
- codeSI
- idOffreAramis
- idCompteFacturation
- idFoncCompteClient
- sapIdCompteClient
- idFoncDocContractuel
- typeService (menu déroulant)
- payeurDivergent (flag)
- dateCreation
- dateResiliation
- dateActivation
- archive (flag)

### Compte Facturation
- idCompteFacturation (non modifiable)
- idParcs
- idCompteServices
- idServices
- idPersonne
- idFoncCompteClient
- idSapCompteFacturation
- prefixCompteFacturation
- typeService (menu déroulant)
- dateCreation
- propagationSIFacturation (flag)
- impaye (flag)
- contentieux (flag)
- payeurDivergent (flag)
- idRum

### Mandat
- idRum (non modifiable)
- idCompteFacturations
- idPersonne
- idFoncCompteClient
- iban
- dateCreation
- statutMandat
- statutSignature
- dateSignature

## Notes

- Tous les champs non modifiables sont désactivés dans les formulaires
- Les dates utilisent le format `yyyy-MM-dd` pour l'envoi à l'API
- Les flags sont gérés avec des switches Element UI
- La vérification des permissions est effectuée avant la recherche et avant la validation
