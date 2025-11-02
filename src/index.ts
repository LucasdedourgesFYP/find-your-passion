// Main entry point for the application
export { default } from './app/_layout';

// Export all types
export * from './types';

// Export all stores
export * from './stores/authStore';
export * from './stores/cartStore';
export * from './stores/filterStore';
export * from './stores/themeStore';
export * from './stores/sentryStore';
export * from './stores/posthogStore';
export * from './stores/stripeStore';

// Export all services
export * from './services/activityService';
export * from './services/authService';
export * from './services/databaseService';
export * from './services/notificationService';

// Export all providers
export * from './providers/AuthProvider';
export * from './providers/ThemeProvider';
export * from './providers/LocationProvider';
export * from './providers/NotificationProvider';
export * from './providers/DatabaseProvider';

// Export all hooks
export * from './hooks/useTheme';

// Export all components
export * from './components/CategoryCard';
export * from './components/ActivityCard';
export * from './components/HeroCarousel';
export * from './components/SearchBar';
export * from './components/LocationButton';
