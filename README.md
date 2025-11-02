# Find Your Passion 🎯

Une application mobile React Native permettant de découvrir et réserver des activités locales passionnantes. Construite avec Expo SDK 50, TypeScript et une architecture moderne.

## ✨ Fonctionnalités

- 🔍 **Découverte d'activités** - Explorez des centaines d'activités locales
- 📍 **Géolocalisation** - Trouvez des activités près de chez vous
- 🎨 **Interface moderne** - Design épuré avec mode clair/sombre
- 💳 **Paiement sécurisé** - Intégration Stripe pour les réservations
- 🔐 **Authentification** - Connexion par email, Google, Apple ou magic link
- 📱 **Notifications push** - Restez informé de vos réservations
- 💾 **Mode offline** - Accès aux données même sans connexion
- 🎯 **Personnalisation** - Recommandations basées sur vos préférences

## 🛠 Stack Technique

### Framework & Langages
- **React Native** 0.73.0
- **Expo SDK 50**
- **TypeScript** 5.1+
- **Expo Router v3** - Navigation déclarative

### État & Données
- **Zustand** - State management léger
- **React Query** - Cache et synchronisation des données
- **Expo SQLite** - Base de données locale

### UI & Styling
- **NativeWind** - Utility-first CSS pour React Native
- **TailwindCSS** - Design system cohérent
- **Lucide React Native** - Icônes vectorielles

### Services & APIs
- **Stripe** - Paiements sécurisés
- **Expo Location** - Géolocalisation
- **Expo Notifications** - Push notifications
- **Expo Camera** - Photos d'activités
- **Sentry** - Monitoring des erreurs
- **PostHog** - Analytics utilisateur

### Qualité & CI/CD
- **ESLint** - Linting du code
- **Prettier** - Formatage automatique
- **Jest** - Tests unitaires
- **GitHub Actions** - CI/CD automatisé
- **EAS Build** - Builds Expo

## 📱 Architecture

```
src/
├── app/                 # Expo Router - Écrans de l'application
├── components/          # Composants React réutilisables
├── screens/            # Écrans principaux de l'application
├── hooks/              # Hooks React personnalisés
├── services/           # Services API et logique métier
├── stores/             # Stores Zustand pour l'état global
├── types/              # Définitions TypeScript
├── providers/          # Context providers React
├── utils/              # Utilitaires et helpers
└── config/             # Configuration de l'application
```

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+
- npm ou yarn
- Expo CLI (`npm install -g expo-cli`)
- Git

### Installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/yourusername/find-your-passion.git
   cd find-your-passion
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   ```bash
   cp .env.example .env
   # Éditer .env avec vos clés API
   ```

4. **Lancer le projet**
   ```bash
   npm start
   ```

### Variables d'Environnement

Copiez `.env.example` vers `.env` et configurez :

```env
# API Configuration
API_URL=http://localhost:3000/api
GRAPHQL_URL=http://localhost:3000/graphql

# Authentication
GOOGLE_CLIENT_ID=your-google-client-id
APPLE_CLIENT_ID=your-apple-client-id

# Stripe
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key

# Monitoring
SENTRY_DSN=your-sentry-dsn
POSTHOG_API_KEY=your-posthog-key

# Maps
MAPBOX_ACCESS_TOKEN=your-mapbox-token
```

## 📱 Scripts de Développement

```bash
# Démarrer le serveur de développement
npm start

# Lancer sur iOS
npm run ios

# Lancer sur Android
npm run android

# Lancer sur Web
npm run web

# Tests
npm test
npm test -- --coverage

# Linting et formatage
npm run lint
npm run lint:fix
npm run format

# Type checking
npm run type-check

# Build staging
npm run build:staging

# Build production
npm run build:production
```

## 🏗 Build & Déploiement

### Configuration EAS

Le projet utilise EAS (Expo Application Services) pour les builds et le déploiement.

#### Environnements

- **Development** : Pour le développement local
- **Staging** : Pour les tests internes
- **Production** : Pour les utilisateurs finaux

#### Build Commands

```bash
# Build staging iOS
eas build --platform ios --profile staging

# Build staging Android
eas build --platform android --profile staging

# Build production iOS
eas build --platform ios --profile production

# Build production Android
eas build --platform android --profile production
```

#### Déploiement

```bash
# Submit to App Store
eas submit -p ios

# Submit to Play Store
eas submit -p android

# Update OTA (Over The Air)
eas update --branch staging
```

## 📊 Monitoring & Analytics

### Sentry

Monitoring des erreurs et des crashs en temps réel.

### PostHog

Analytics utilisateur pour comprendre l'utilisation de l'application.

```javascript
// Exemple d'événement PostHog
posthog.capture('activity_booked', {
  activity_id: '123',
  category: 'cooking',
  price: 65,
});
```

## 🔒 Sécurité

### Authentification

- JWT tokens avec refresh automatique
- Support de Google Sign-In et Apple Sign-In
- Magic links pour une connexion sans mot de passe

### Permissions

- Géolocalisation : demande explicite à l'utilisateur
- Notifications : permission requise
- Caméra : pour les photos d'activités

### Données

- Stockage sécurisé des tokens avec SecureStore
- Chiffrement des données sensibles
- RGPD compliant avec consentement explicite

## 🧪 Tests

### Tests Unitaires

```bash
# Lancer tous les tests
npm test

# Avec coverage
npm test -- --coverage

# Mode watch
npm test -- --watch
```

### Tests E2E

Les tests E2E utilisent Detox :

```bash
# Build pour les tests E2E
detox build --configuration ios.sim.debug

# Lancer les tests E2E
detox test --configuration ios.sim.debug
```

## 📚 Documentation API

### Endpoints Principaux

```javascript
// Activités
GET    /api/activities              # Liste des activités
GET    /api/activities/search       # Recherche d'activités
GET    /api/activities/:id          # Détail d'une activité
POST   /api/activities              # Créer une activité

// Réservations
GET    /api/bookings                # Liste des réservations
POST   /api/bookings                # Créer une réservation
PUT    /api/bookings/:id            # Modifier une réservation
DELETE /api/bookings/:id            # Annuler une réservation

// Authentification
POST   /api/auth/login              # Connexion
POST   /api/auth/register           # Inscription
POST   /api/auth/refresh            # Rafraîchir le token
POST   /api/auth/logout             # Déconnexion
```

## 🎨 Design System

### Couleurs

```javascript
// Palette de couleurs
primary:    '#ef4444'    // Rouge principal
secondary:  '#22c55e'    // Vert
accent:     '#f59e0b'    // Orange
neutral:    '#6b7280'    // Gris
```

### Typographie

```javascript
// Échelle de typographie
text-xs:    12px
text-sm:    14px
text-base:  16px
text-lg:    18px
text-xl:    20px
text-2xl:   24px
```

### Composants

- **Button** - Boutons avec variants
- **Card** - Cards avec ombres et bordures
- **Input** - Inputs avec validation
- **Modal** - Modals animés
- **Toast** - Notifications toast

## 🌍 Internationalisation

L'application supporte le français et l'anglais.

```javascript
// Exemple d'utilisation
import { useTranslation } from 'react-i18next';

const { t } = useTranslation();
return <Text>{t('home.welcome')}</Text>;
```

## 📱 Support des Plateformes

### iOS

- iOS 13+
- iPhone et iPad
- Support des écrans dynamiques

### Android

- Android 6.0+ (API level 23)
- Support des tablettes
- Material Design

### Web

- Navigateurs modernes
- Responsive design
- PWA support

## 🤝 Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

### Guidelines

- Suivez les conventions de code existantes
- Ajoutez des tests pour les nouvelles fonctionnalités
- Documentez les changements importants
- Assurez-vous que tous les tests passent

## 📄 License

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🆘 Support

- 📧 Email : support@findyourpassion.com
- 💬 Discord : [Join our community](https://discord.gg/findyourpassion)
- 📖 Documentation : [docs.findyourpassion.com](https://docs.findyourpassion.com)
- 🐛 Bug Reports : [GitHub Issues](https://github.com/yourusername/find-your-passion/issues)

## 🙏 Remerciements

- [Expo Team](https://expo.dev) pour la plateforme incroyable
- [React Native Community](https://reactnative.dev) pour le framework
- [Contributors](CONTRIBUTORS.md) pour leur aide précieuse

---

**Built with ❤️ by the Find Your Passion team**
