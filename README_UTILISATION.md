# Chats Perdus - Application Mobile

## 🐱 Description

**Chats Perdus** est une application mobile développée avec Expo et React Native qui permet de centraliser les annonces de chats perdus. L'objectif est de remplacer les affiches papier par une solution numérique géolocalisée.

## ✨ Fonctionnalités

### 🏠 Écran d'Accueil
- Interface de bienvenue avec accès rapide aux fonctionnalités
- Boutons d'accès direct à la création d'annonce et à la consultation

### 🗺️ Carte Interactive
- Visualisation géographique des chats perdus
- Markers cliquables avec informations de base
- Navigation vers le détail des annonces
- ⚠️ Note : La carte n'est disponible que sur mobile (iOS/Android)

### 📋 Liste des Annonces
- Affichage sous forme de cards avec photos
- Informations essentielles : nom, race, couleur, lieu
- Système de filtrage avancé
- Rafraîchissement par glissement

### ➕ Création d'Annonce
- Formulaire complet avec validation
- Ajout de photos (caméra ou galerie)
- Géolocalisation automatique
- Informations de contact

### 🔍 Système de Filtres
- Filtrage par couleur, race, taille
- Filtrage par distance (géolocalisé)
- Filtrage par date de disparition
- Interface intuitive avec réinitialisation

### 📄 Génération de PDF
- Création automatique d'affiches PDF
- Intégration des photos et QR codes
- Options de partage et d'impression
- Design professionnel optimisé pour l'impression

### 📱 Détails des Annonces
- Affichage complet des informations
- Galerie de photos
- Contact direct (téléphone/email)
- Marquage comme "retrouvé"

## 🚀 Installation et Lancement

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn
- Expo CLI : `npm install -g @expo/cli`

### Installation des dépendances
```bash
cd chats-perdus
npm install
```

### Lancement en mode développement

#### Sur le web (navigateur)
```bash
npx expo start --web
```
📱 Accès : http://localhost:8081

#### Sur mobile (iOS/Android)
```bash
npx expo start
```
1. Installer l'app **Expo Go** sur votre téléphone
2. Scanner le QR code affiché dans le terminal

### Build pour production

#### Android (APK)
```bash
npx expo build:android
```

#### iOS (IPA)
```bash
npx expo build:ios
```

## 📁 Structure du Projet

```
src/
├── components/           # Composants réutilisables
│   ├── AnnonceCard.tsx  # Carte d'annonce
│   └── FiltreComponent.tsx # Interface de filtres
├── screens/             # Écrans principaux
│   ├── HomeScreen.tsx   # Écran d'accueil
│   ├── CarteScreen.tsx  # Carte des chats perdus
│   ├── ListeAnnoncesScreen.tsx # Liste des annonces
│   ├── CreerAnnonceScreen.tsx # Création d'annonce
│   ├── DetailAnnonceScreen.tsx # Détail d'une annonce
│   └── FiltresScreen.tsx # Écran de filtres
├── services/            # Services métier
│   ├── StorageService.ts # Gestion du stockage local
│   ├── LocationService.ts # Services de géolocalisation
│   ├── PDFService.ts    # Génération de PDF
│   └── QRCodeService.ts # Génération de QR codes
├── navigation/          # Configuration de navigation
│   └── AppNavigator.tsx # Navigation principale
└── types/              # Définitions TypeScript
    └── index.ts        # Types et interfaces
```

## 🛠️ Technologies Utilisées

- **Framework** : Expo SDK 54 + React Native
- **Langage** : TypeScript
- **Navigation** : React Navigation v6
- **Stockage** : AsyncStorage
- **Géolocalisation** : Expo Location
- **Cartes** : React Native Maps (mobile uniquement)
- **Photos** : Expo Image Picker + Camera
- **PDF** : Expo Print
- **QR Codes** : react-native-qrcode-svg
- **UI** : React Native (composants natifs)

## 📊 Données et Stockage

### Stockage Local
Les données sont stockées localement sur l'appareil via AsyncStorage :
- **Annonces** : Liste complète des chats perdus/retrouvés
- **Préférences** : Paramètres utilisateur et filtres

### Structure des Données

```typescript
interface ChatPerdu {
  id: string;
  nom: string;
  description?: string;
  photos?: string[];
  race?: string;
  couleur: string;
  taille: 'petit' | 'moyen' | 'grand';
  dateDisparition: Date;
  dateCreation: Date;
  lieuDisparition: {
    adresse: string;
    latitude: number;
    longitude: number;
  };
  contact: {
    nom: string;
    telephone: string;
    email?: string;
  };
  statut: 'perdu' | 'retrouve';
}
```

## 🔧 Configuration

### Permissions Requises

#### Android (app.json)
```json
{
  "permissions": [
    "ACCESS_FINE_LOCATION",
    "ACCESS_COARSE_LOCATION",
    "CAMERA",
    "READ_EXTERNAL_STORAGE",
    "WRITE_EXTERNAL_STORAGE"
  ]
}
```

#### iOS (app.json)
```json
{
  "infoPlist": {
    "NSLocationWhenInUseUsageDescription": "Cette app utilise la localisation pour géolocaliser les annonces de chats perdus.",
    "NSCameraUsageDescription": "Cette app utilise la caméra pour prendre des photos des chats perdus.",
    "NSPhotoLibraryUsageDescription": "Cette app accède à vos photos pour ajouter des images aux annonces."
  }
}
```

## 🐛 Limitations Connues

1. **Carte Web** : React Native Maps n'est pas compatible avec le web. Une version alternative est affichée.
2. **Stockage** : Les données sont stockées localement uniquement (pas de synchronisation cloud).
3. **Photos** : Sur le web, l'accès à la caméra peut être limité selon le navigateur.
4. **Géolocalisation** : Nécessite l'autorisation de l'utilisateur sur toutes les plateformes.

## 🔮 Améliorations Futures

- [ ] Synchronisation cloud (Firebase/AWS)
- [ ] Système de notifications push
- [ ] Chat intégré entre propriétaires
- [ ] Modération des annonces
- [ ] Système de signalement
- [ ] API REST pour le backend
- [ ] Version web full-responsive
- [ ] Intégration réseaux sociaux
- [ ] Statistiques et analytics
- [ ] Mode hors-ligne avancé

## 🆘 Support et Contribution

Pour signaler un bug ou proposer une amélioration :
1. Ouvrir une issue sur GitHub
2. Décrire le problème avec des captures d'écran
3. Indiquer la plateforme (iOS/Android/Web)
4. Joindre les logs d'erreur si disponibles

## 📄 Licence

Ce projet est développé dans un cadre éducatif et de démonstration.
