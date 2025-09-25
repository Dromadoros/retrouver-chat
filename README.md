# 🐱 Chats Perdus - Application Mobile

Une application mobile développée avec **Expo SDK 54** (dernière version) pour aider à retrouver les chats perdus. L'application centralise les annonces de chats perdus et remplace les affiches papier par une solution numérique géolocalisée.

## 📱 Fonctionnalités

### 🏠 Pour les propriétaires de chats perdus
- ✅ Créer une annonce complète (photo, description, localisation)
- ✅ Générer automatiquement une affiche PDF avec QR code
- ✅ Gérer ses annonces (modifier, marquer comme retrouvé)
- ✅ Partager les annonces

### 👥 Pour les citoyens qui veulent aider
- ✅ Consulter la carte interactive des chats perdus
- ✅ Voir la liste des annonces avec filtres avancés
- ✅ Contacter directement les propriétaires
- ✅ Scanner les QR codes sur les affiches

### 🎯 Fonctionnalités principales
1. **Carte interactive** avec géolocalisation
2. **Formulaire complet** de création d'annonce
3. **Génération d'affiches PDF** avec QR codes
4. **Système de filtres** (distance, couleur, race, date)
5. **Gestion des permissions** (caméra, localisation)
6. **Stockage local** avec AsyncStorage

## 🛠️ Technologies utilisées

- **Framework**: Expo SDK 54 (dernière version)
- **Langage**: TypeScript
- **Navigation**: React Navigation v6
- **Cartes**: React Native Maps
- **Stockage**: AsyncStorage
- **Photos**: Expo Image Picker
- **Géolocalisation**: Expo Location
- **PDFs**: Expo Print
- **QR Codes**: React Native QR Code SVG

## 📦 Installation

```bash
# Cloner le projet
git clone [URL_DU_REPO]
cd chats-perdus

# Installer les dépendances
npm install

# Lancer l'application
npx expo start
```

## 🚀 Démarrage

### Mode développement
```bash
# Lancer sur le web
npx expo start --web

# Lancer sur iOS (nécessite macOS)
npx expo start --ios

# Lancer sur Android
npx expo start --android
```

### Application Expo Go
1. Installer l'application Expo Go sur votre téléphone
2. Scanner le QR code généré par `npx expo start`

## 📱 Build pour production

### Build Android (APK)
```bash
npx eas build --platform android --profile preview
```

### Build iOS (avec Apple Developer Account)
```bash
npx eas build --platform ios --profile preview
```

## 📂 Structure du projet

```
chats-perdus/
├── src/
│   ├── components/          # Composants réutilisables
│   │   └── FiltreComponent.tsx
│   ├── navigation/          # Configuration de navigation
│   │   └── AppNavigator.tsx
│   ├── screens/            # Écrans de l'application
│   │   ├── CarteScreen.tsx
│   │   ├── CreerAnnonceScreen.tsx
│   │   ├── DetailAnnonceScreen.tsx
│   │   ├── ListeScreen.tsx
│   │   ├── MesAnnoncesScreen.tsx
│   │   ├── ProfilScreen.tsx
│   │   └── AfficheGenereScreen.tsx
│   ├── services/           # Services métier
│   │   ├── LocationService.ts
│   │   ├── PDFService.ts
│   │   └── StorageService.ts
│   └── types/              # Définitions TypeScript
│       └── index.ts
├── assets/                 # Images et ressources
├── app.json               # Configuration Expo
├── App.tsx               # Point d'entrée
└── package.json
```

## 🔧 Configuration

### Permissions requises

L'application demande les permissions suivantes :

- **📷 Caméra** : Pour prendre des photos des chats
- **��️ Galerie photo** : Pour sélectionner des images existantes
- **📍 Géolocalisation** : Pour localiser les annonces
- **📱 Stockage** : Pour sauvegarder les PDFs générés

### Variables d'environnement

Aucune variable d'environnement n'est requise pour le moment (stockage local uniquement).

## 🎨 Design

- **Couleur principale** : `#ff6b6b` (rouge/orange)
- **Interface** : Material Design
- **Thème** : Mode clair uniquement
- **Responsive** : Adaptatif iOS et Android

## 🧪 Fonctionnalités à développer

- [ ] Système de notifications push
- [ ] Base de données cloud (Firebase)
- [ ] Authentification utilisateur
- [ ] Messagerie intégrée
- [ ] Partage sur réseaux sociaux
- [ ] Mode sombre
- [ ] Localisation multilingue

## 📋 Prérequis techniques

- **Node.js** : Version 18+
- **Expo CLI** : Installé globalement (`npm install -g @expo/cli`)
- **Android Studio** : Pour l'émulateur Android
- **Xcode** : Pour l'émulateur iOS (macOS uniquement)

## 🐛 Débogage

### Problèmes courants

1. **Erreur de géolocalisation** : Vérifier les permissions dans les paramètres
2. **Problème de caméra** : Redémarrer l'application Expo
3. **Build échoué** : Nettoyer le cache avec `npx expo start -c`

### Logs
```bash
# Voir les logs détaillés
npx expo start --no-dev --minify
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commiter les changes (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

## 👨‍💻 Auteur

Développé avec ❤️ pour aider à retrouver nos amis félins.

---

**Note** : Cette application stocke actuellement les données localement sur l'appareil. Pour un usage en production, il est recommandé d'implémenter une base de données cloud.
