# 🚀 Guide de Démarrage Rapide - Chats Perdus

## ⚡ Installation Express (5 minutes)

```bash
# 1. Aller dans le dossier du projet
cd chats-perdus

# 2. Installer les dépendances
npm install

# 3. Lancer l'application
npx expo start
```

## 📱 Tester l'application

### Option 1 : Navigateur Web (Le plus rapide)
1. Appuyer sur `w` dans le terminal
2. L'application s'ouvrira dans votre navigateur à `http://localhost:8081`

### Option 2 : Téléphone (Expérience complète)
1. Installer **Expo Go** depuis l'App Store ou Google Play
2. Scanner le QR code affiché dans le terminal
3. L'application se lancera sur votre téléphone

### Option 3 : Émulateur
- **Android** : Appuyer sur `a` (nécessite Android Studio)
- **iOS** : Appuyer sur `i` (nécessite macOS + Xcode)

## 🎯 Fonctionnalités à tester

### 1. Écran d'accueil ✅
- Interface moderne avec couleur thème `#ff6b6b`
- Navigation intuitive

### 2. Création d'annonce 📝
- Formulaire complet
- Upload de photos
- Géolocalisation automatique

### 3. Carte interactive 🗺️
- Visualisation des annonces
- Géolocalisation en temps réel
- Filtres avancés

### 4. Génération PDF 📄
- Affiche automatique avec QR code
- Prête pour impression format A4

## 🛠️ Commandes utiles

```bash
# Nettoyer le cache en cas de problème
npx expo start -c

# Voir les logs détaillés
npx expo start --no-dev --minify

# Build pour test sur appareil réel
npx eas build --platform android --profile preview
```

## 🆘 Résolution de problèmes

### Problème de démarrage
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules
npm install
npx expo start -c
```

### Erreur de géolocalisation
- Vérifier que les permissions sont accordées dans les paramètres de l'appareil/navigateur

### Build échoué
```bash
# Mettre à jour Expo CLI
npm install -g @expo/cli@latest
npx expo install --fix
```

## 📱 Prêt pour production

L'application est configurée pour être buildée sur :
- ✅ **Android** (APK/AAB)
- ✅ **iOS** (avec compte développeur Apple)
- ✅ **Web** (PWA compatible)

---

**🎉 Votre application est prête ! Les chats perdus de votre région peuvent maintenant être retrouvés plus facilement.**
