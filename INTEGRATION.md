# Guide d'intégration - Rattrapage Unitaire

## Fichiers créés

### Composants Vue.js 2

1. **`src/components/ModifsUnitaires.vue`**
   - Composant principal avec les onglets
   - Affiche l'onglet "Rattrapage unitaire" uniquement si l'utilisateur a la permission `ADMIN_UPDATE`

2. **`src/components/RattrapageUnitaire.vue`**
   - Page principale de rattrapage unitaire
   - Gère la sélection du type d'objet, la recherche et l'affichage des formulaires

3. **`src/components/forms/PersonneForm.vue`**
   - Formulaire pour modifier une Personne

4. **`src/components/forms/ServiceForm.vue`**
   - Formulaire pour modifier un Service

5. **`src/components/forms/CompteFacturationForm.vue`**
   - Formulaire pour modifier un Compte de Facturation

6. **`src/components/forms/MandatForm.vue`**
   - Formulaire pour modifier un Mandat

### Services

7. **`src/services/rattrapageService.js`**
   - Service pour les appels API (recherche et mise à jour)

### Store Vuex (exemple)

8. **`src/store/modules/permissions.js`**
   - Module Vuex exemple pour la gestion des permissions

## Étapes d'intégration

### 1. Copier les fichiers

Copiez tous les fichiers créés dans votre projet Vue.js 2 existant en conservant la structure de dossiers.

### 2. Vérifier les dépendances

Assurez-vous d'avoir installé :
- `vue` (^2.6.x)
- `vuex` (^3.x)
- `element-ui` (^2.15.x)
- `axios` (^0.27.x)

### 3. Configurer le store Vuex

Si vous n'avez pas déjà un système de permissions, intégrez le module `permissions.js` dans votre store :

```javascript
// src/store/index.js
import Vue from 'vue'
import Vuex from 'vuex'
import permissions from './modules/permissions'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    permissions
  },
  // ... autres modules
})
```

Et assurez-vous que votre store expose `hasPermission` au niveau global ou via le module permissions.

### 4. Intégrer le composant ModifsUnitaires

Dans votre routeur ou composant parent, utilisez le composant `ModifsUnitaires` :

```vue
<template>
  <div>
    <ModifsUnitaires />
  </div>
</template>

<script>
import ModifsUnitaires from '@/components/ModifsUnitaires.vue'

export default {
  components: {
    ModifsUnitaires
  }
}
</script>
```

### 5. Configurer les endpoints API

Implémentez les endpoints suivants dans votre backend :

#### GET `/api/rattrapage/{collection}/{id}`
- `collection` : `personnes`, `services`, `comptesFacturation`, ou `mandats`
- `id` : ID de l'objet à rechercher
- Retourne l'objet trouvé en JSON
- Vérifie la permission `ADMIN_UPDATE`

#### PUT `/api/rattrapage/{collection}/{id}`
- `collection` : `personnes`, `services`, `comptesFacturation`, ou `mandats`
- `id` : ID de l'objet à mettre à jour
- Body : données du formulaire en JSON
- Retourne l'objet mis à jour
- Vérifie la permission `ADMIN_UPDATE`

### 6. Configuration axios (optionnel)

Si vous utilisez des intercepteurs axios pour l'authentification, assurez-vous qu'ils sont configurés dans votre projet.

### 7. Variables d'environnement

Si nécessaire, configurez `VUE_APP_API_BASE_URL` dans votre fichier `.env` :

```
VUE_APP_API_BASE_URL=http://localhost:3000/api
```

## Structure des données attendues par l'API

### Personne
```json
{
  "idPersonne": "string",
  "personneMorale": boolean,
  "dateCreation": "yyyy-MM-dd",
  "masque": boolean,
  "idFoncRL": "string"
}
```

### Service
```json
{
  "idCompteService": "string",
  "idParc": "string",
  "codeSI": "string",
  "idOffreAramis": "string",
  "idCompteFacturation": "string",
  "idFoncCompteClient": "string",
  "sapIdCompteClient": "string",
  "idFoncDocContractuel": "string",
  "typeService": "MOBILE|FIXE|BHT|LOCATION|AUTRE",
  "payeurDivergent": boolean,
  "dateCreation": "yyyy-MM-dd",
  "dateResiliation": "yyyy-MM-dd",
  "dateActivation": "yyyy-MM-dd",
  "archive": boolean
}
```

### Compte Facturation
```json
{
  "idCompteFacturation": "string",
  "idParcs": "string",
  "idCompteServices": "string",
  "idServices": "string",
  "idPersonne": "string",
  "idFoncCompteClient": "string",
  "idSapCompteFacturation": "string",
  "prefixCompteFacturation": "string",
  "typeService": "MOBILE|FIXE|BHT|LOCATION|AUTRE",
  "dateCreation": "yyyy-MM-dd",
  "propagationSIFacturation": boolean,
  "impaye": boolean,
  "contentieux": boolean,
  "payeurDivergent": boolean,
  "idRum": "string"
}
```

### Mandat
```json
{
  "idRum": "string",
  "idCompteFacturations": "string",
  "idPersonne": "string",
  "idFoncCompteClient": "string",
  "iban": "string",
  "dateCreation": "yyyy-MM-dd",
  "statutMandat": "string",
  "statutSignature": "string",
  "dateSignature": "yyyy-MM-dd"
}
```

## Notes importantes

1. **Permissions** : La vérification `ADMIN_UPDATE` est effectuée côté client ET doit être vérifiée côté serveur
2. **Format des dates** : Les dates sont envoyées au format `yyyy-MM-dd`
3. **Champs non modifiables** : Les champs `idPersonne`, `idCompteService`, `idCompteFacturation`, et `idRum` sont désactivés dans les formulaires
4. **Confirmation** : Une boîte de dialogue de confirmation s'affiche avant chaque validation
5. **Gestion d'erreurs** : Les erreurs sont affichées via des messages Element UI

## Personnalisation

Vous pouvez personnaliser :
- Les styles CSS dans chaque composant
- Les messages d'erreur dans `rattrapageService.js`
- Les options du menu déroulant `typeService`
- La structure des formulaires selon vos besoins spécifiques
