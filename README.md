# CookNote

Application mobile de recettes, liste de courses et carnet de cuisine, réalisée pour le module
« Cross Platform React Native ».

L'application est 100 % locale : aucun serveur, aucun appel réseau. Le catalogue est un fichier JSON
intégré à l'app. Les comptes et les données des utilisateurs sont stockés sur le téléphone avec MMKV.

## Type de projet

Projet **React Native CLI** (sans Expo), en TypeScript strict (`strict` et `noUncheckedIndexedAccess`).

| Besoin | Librairie |
| --- | --- |
| Navigation | React Navigation 7 (native-stack, bottom-tabs) |
| État global | Zustand + middleware `persist` |
| Stockage | react-native-mmkv |
| Hash du mot de passe | react-native-quick-crypto (SHA-256 + sel aléatoire) |
| Caméra et QR code | react-native-vision-camera 5 + barcode-scanner |
| Création des QR codes | react-native-qrcode-svg |
| Galerie | react-native-image-picker |
| Tests unitaires | Jest |
| Copie des photos | @react-native-documents/picker (`keepLocalCopy`) |
| Splash natif | react-native-bootsplash |
| Icônes | react-native-vector-icons |

## Choix de navigation

J'ai choisi **React Navigation** et non Expo Router :

- le projet est en React Native CLI, et Expo Router demande Expo ;
- les routes sont déclarées dans le code : le flux public / privé dépend directement de la session du store ;
- les `ParamList` typent chaque écran et ses paramètres.

```
RootNavigator
├── Auth (pas de session)    Connexion → Inscription
├── Main (session)
│   ├── Découvrir            Découvrir → Catégorie → Détail recette
│   ├── Mes recettes         Liste → Formulaire → Détail recette
│   ├── Courses
│   └── Carnet               Carnet → Nouvelle entrée → Détail entrée
├── Profil
├── Scan                     modale
└── Caméra                   modale plein écran
```

## Installation

Prérequis : Node.js 22 ou plus, JDK 17, Android SDK (`ANDROID_HOME` défini) et un émulateur ou un
téléphone Android.

```bash
npm install
```

## Lancement

```bash
npm start          # serveur Metro
npm run android    # dans un deuxième terminal : compile et installe l'app
```

Autres commandes :

```bash
npx tsc --noEmit   # vérifie les types
npm test           # tests unitaires
npm run lint       # ESLint
```

Générer l'APK :

```bash
cd android
./gradlew assembleRelease
# android/app/build/outputs/apk/release/app-release.apk
```

## Architecture

```
src/
├── components/     atoms, molecules, organisms, templates (AppLayout)
├── screens/        lisent les stores, jamais le JSON ni MMKV
├── navigation/     RootNavigator, AuthStack, AppTabs, types.ts
├── repositories/   recipeRepository : seul point d'accès au catalogue
├── store/          storage.ts (adaptateur MMKV) et les 5 stores Zustand
├── services/media/ galerie et copie des photos
├── hooks/ theme/ types/ utils/
```

Circulation des données : écran → store Zustand → `recipeRepository` (JSON) ou `persist` (MMKV).

- **Données séparées par utilisateur** : chaque store garde un `Record<UserId, …>` et les sélecteurs ne
  lisent que l'entrée de l'utilisateur connecté.
- **Mot de passe** : seuls le hash et le sel sont stockés. Cette authentification reste locale : elle ne
  remplace pas celle d'un serveur.
- **Photos** : copiées dans le dossier de documents de l'app, elles s'affichent encore après un redémarrage.
- **Simuler des erreurs** (Profil) : une requête sur 3 échoue, pour montrer les états d'erreur et Réessayer.

## Scanner un QR code

Le QR code doit contenir l'identifiant d'une recette, par exemple `cooknote://recipe/r-001`.

## Bonus réalisés

- QR code pour partager une recette (bouton « Afficher le QR code » sur la page recette).
- Fusion des ingrédients identiques dans la liste de courses.
- Tests unitaires (`scaleQuantity`, validateurs, fusion des ingrédients).
- Suppression du compte et de ses données.

## Captures d'écran

| Connexion | Découvrir | Détail recette | Formulaire |
| --- | --- | --- | --- |
| ![Connexion](docs/captures/connexion.jpg) | ![Découvrir](docs/captures/decouvrir.jpg) | ![Détail recette](docs/captures/detail-recette.jpg) | ![Formulaire](docs/captures/formulaire.jpg) |

| Courses | Carnet | Profil (thème sombre) |
| --- | --- | --- |
| ![Courses](docs/captures/courses.jpg) | ![Carnet](docs/captures/carnet.jpg) | ![Profil](docs/captures/profil.jpg) |

## Répartition des tâches

Projet individuel réalisé par Amal Jallouli.
