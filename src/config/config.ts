// App Constants

export const APP_CONFIG = {
  name: 'Find Your Passion',
  version: '1.0.0',
  buildNumber: '1',
  author: 'Find Your Passion Team',
  description: 'Discover and book amazing local activities',
  website: 'https://findyourpassion.com',
  supportEmail: 'support@findyourpassion.com',
};

// API Configuration
export const API_CONFIG = {
  baseURL: process.env.API_URL || 'http://localhost:3000/api',
  graphqlURL: process.env.GRAPHQL_URL || 'http://localhost:3000/graphql',
  timeout: 10000,
  retryAttempts: 3,
  retryDelay: 1000,
};

// Cache Configuration
export const CACHE_CONFIG = {
  // Search cache duration (1 hour)
  searchCacheDuration: 1000 * 60 * 60,
  
  // Activity cache duration (24 hours)
  activityCacheDuration: 1000 * 60 * 60 * 24,
  
  // User preferences cache duration (7 days)
  preferencesCacheDuration: 1000 * 60 * 60 * 24 * 7,
  
  // Max cache size (100MB)
  maxCacheSize: 100 * 1024 * 1024,
};

// Map Configuration
export const MAP_CONFIG = {
  defaultRegion: {
    latitude: 48.8566, // Paris
    longitude: 2.3522,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
  
  searchRadius: 10, // kilometers
  maxSearchRadius: 50, // kilometers
  
  // Map styles
  mapStyle: [
    {
      elementType: 'geometry',
      stylers: [
        {
          color: '#f5f5f5',
        },
      ],
    },
    {
      elementType: 'labels.icon',
      stylers: [
        {
          visibility: 'off',
        },
      ],
    },
    {
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#616161',
        },
      ],
    },
    {
      elementType: 'labels.text.stroke',
      stylers: [
        {
          color: '#f5f5f5',
        },
      ],
    },
    {
      featureType: 'administrative.land_parcel',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#bdbdbd',
        },
      ],
    },
    {
      featureType: 'poi',
      elementType: 'geometry',
      stylers: [
        {
          color: '#eeeeee',
        },
      ],
    },
    {
      featureType: 'poi',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#757575',
        },
      ],
    },
    {
      featureType: 'poi.park',
      elementType: 'geometry',
      stylers: [
        {
          color: '#e5f5e0',
        },
      ],
    },
    {
      featureType: 'poi.park',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#9e9e9e',
        },
      ],
    },
    {
      featureType: 'road',
      elementType: 'geometry',
      stylers: [
        {
          color: '#ffffff',
        },
      ],
    },
    {
      featureType: 'road.arterial',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#757575',
        },
      ],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry',
      stylers: [
        {
          color: '#dadada',
        },
      ],
    },
    {
      featureType: 'road.highway',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#616161',
        },
      ],
    },
    {
      featureType: 'road.local',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#9e9e9e',
        },
      ],
    },
    {
      featureType: 'transit.line',
      elementType: 'geometry',
      stylers: [
        {
          color: '#e5e5e5',
        },
      ],
    },
    {
      featureType: 'transit.station',
      elementType: 'geometry',
      stylers: [
        {
          color: '#eeeeee',
        },
      ],
    },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [
        {
          color: '#c9c9c9',
        },
      ],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#9e9e9e',
        },
      ],
    },
  ],
};

// Notification Configuration
export const NOTIFICATION_CONFIG = {
  // Notification categories
  categories: [
    {
      identifier: 'booking',
      actions: [
        {
          identifier: 'view_booking',
          title: 'Voir la réservation',
          options: {
            opensAppToForeground: true,
          },
        },
        {
          identifier: 'cancel_booking',
          title: 'Annuler',
          options: {
            destructive: true,
          },
        },
      ],
    },
    {
      identifier: 'promotion',
      actions: [
        {
          identifier: 'view_offer',
          title: 'Voir l\'offre',
          options: {
            opensAppToForeground: true,
          },
        },
      ],
    },
  ],
  
  // Default notification settings
  defaultSettings: {
    push: true,
    email: true,
    sms: false,
    bookings: true,
    promotions: false,
  },
};

// Payment Configuration
export const PAYMENT_CONFIG = {
  // Stripe configuration
  stripe: {
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || '',
    merchantIdentifier: 'merchant.com.findyourpassion',
    urlScheme: 'findyourpassion',
  },
  
  // Supported currencies
  currencies: ['EUR', 'USD', 'GBP'],
  
  // Default currency
  defaultCurrency: 'EUR',
  
  // Payment methods
  paymentMethods: [
    'card',
    'apple_pay',
    'google_pay',
  ],
};

// Analytics Configuration
export const ANALYTICS_CONFIG = {
  // PostHog configuration
  posthog: {
    apiKey: process.env.POSTHOG_API_KEY || '',
    host: process.env.POSTHOG_HOST || 'https://app.posthog.com',
  },
  
  // Sentry configuration
  sentry: {
    dsn: process.env.SENTRY_DSN || '',
    environment: process.env.ENVIRONMENT || 'development',
  },
  
  // Events to track
  events: {
    APP_OPENED: 'app_opened',
    ACTIVITY_VIEWED: 'activity_viewed',
    ACTIVITY_BOOKED: 'activity_booked',
    SEARCH_PERFORMED: 'search_performed',
    FILTER_APPLIED: 'filter_applied',
    USER_REGISTERED: 'user_registered',
    USER_LOGGED_IN: 'user_logged_in',
    PAYMENT_SUCCESS: 'payment_success',
    PAYMENT_FAILED: 'payment_failed',
  },
};

// Feature Flags
export const FEATURE_FLAGS = {
  // Enable/disable features
  enableAnalytics: process.env.ENABLE_ANALYTICS === 'true',
  enableCrashReporting: process.env.ENABLE_CRASH_REPORTING === 'true',
  enableOfflineMode: process.env.ENABLE_OFFLINE_MODE === 'true',
  enablePushNotifications: process.env.ENABLE_PUSH_NOTIFICATIONS === 'true',
  enableSocialLogin: process.env.ENABLE_SOCIAL_LOGIN === 'true',
  enableStripePayments: process.env.ENABLE_STRIPE_PAYMENTS === 'true',
  
  // Development features
  enableMockData: process.env.NODE_ENV === 'development',
  enableDebugMode: process.env.DEBUG_MODE === 'true',
};

// UI Configuration
export const UI_CONFIG = {
  // Animation durations
  animations: {
    fadeIn: 300,
    slideUp: 300,
    bounceIn: 600,
    modal: 250,
    pageTransition: 400,
  },
  
  // Debounce delays
  debounce: {
    search: 500,
    input: 300,
    scroll: 100,
  },
  
  // Refresh intervals
  refresh: {
    activities: 1000 * 60 * 5, // 5 minutes
    location: 1000 * 30, // 30 seconds
    notifications: 1000 * 60 * 60, // 1 hour
  },
  
  // Pagination
  pagination: {
    defaultPageSize: 20,
    maxPageSize: 100,
    loadMoreThreshold: 0.8, // 80% of scroll
  },
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erreur de connexion. Vérifiez votre connexion internet.',
  SERVER_ERROR: 'Erreur serveur. Veuillez réessayer plus tard.',
  AUTH_ERROR: 'Erreur d\'authentification. Veuillez vous reconnecter.',
  PERMISSION_ERROR: 'Permission refusée. Veuillez vérifier vos paramètres.',
  VALIDATION_ERROR: 'Données invalides. Veuillez vérifier vos informations.',
  NOT_FOUND_ERROR: 'Ressource introuvable.',
  UNKNOWN_ERROR: 'Une erreur inconnue s\'est produite.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Connexion réussie !',
  REGISTER_SUCCESS: 'Compte créé avec succès !',
  BOOKING_SUCCESS: 'Réservation confirmée !',
  PAYMENT_SUCCESS: 'Paiement effectué avec succès !',
  PROFILE_UPDATE_SUCCESS: 'Profil mis à jour !',
  PASSWORD_RESET_SUCCESS: 'Email de réinitialisation envoyé !',
};

export default {
  APP_CONFIG,
  API_CONFIG,
  CACHE_CONFIG,
  MAP_CONFIG,
  NOTIFICATION_CONFIG,
  PAYMENT_CONFIG,
  ANALYTICS_CONFIG,
  FEATURE_FLAGS,
  UI_CONFIG,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
};
