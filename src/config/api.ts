export const API_CONFIG = {
  baseURL: process.env.API_URL || 'http://localhost:3000/api',
  graphqlURL: process.env.GRAPHQL_URL || 'http://localhost:3000/graphql',
  
  // API endpoints
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      refresh: '/auth/refresh',
      validate: '/auth/validate',
      me: '/auth/me',
      'magic-link': '/auth/magic-link',
      google: '/auth/google',
      apple: '/auth/apple',
    },
    activities: {
      list: '/activities',
      search: '/activities/search',
      featured: '/activities/featured',
      popular: '/activities/popular',
      nearby: '/activities/nearby',
      byId: (id: string) => `/activities/${id}`,
      categories: '/categories',
    },
    bookings: {
      list: '/bookings',
      create: '/bookings',
      byId: (id: string) => `/bookings/${id}`,
      cancel: (id: string) => `/bookings/${id}/cancel`,
    },
    payments: {
      createIntent: '/payments/create-intent',
      confirm: '/payments/confirm',
    },
    users: {
      profile: (id: string) => `/users/${id}`,
      preferences: (id: string) => `/users/${id}/preferences`,
    },
  },
  
  // Request timeouts
  timeout: 10000,
  
  // Retry configuration
  retry: {
    maxRetries: 3,
    delay: 1000,
  },
};
