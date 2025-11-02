import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StripeProvider } from '@stripe/stripe-react-native';
import * as Sentry from 'expo-sentry';
import { PostHogProvider } from 'expo-posthog';

import { AuthProvider } from '@/providers/AuthProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { LocationProvider } from '@/providers/LocationProvider';
import { NotificationProvider } from '@/providers/NotificationProvider';
import { DatabaseProvider } from '@/providers/DatabaseProvider';

import { useStripeStore } from '@/stores/stripeStore';
import { useSentryStore } from '@/stores/sentryStore';
import { usePostHogStore } from '@/stores/posthogStore';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
      retry: 1,
      retryDelay: 1000,
    },
    mutations: {
      retry: 0,
    },
  },
});

// Initialize Sentry
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  enableInExpoDevelopment: false,
  debug: __DEV__,
});

export default function RootLayout() {
  const stripePublishableKey = useStripeStore((state) => state.publishableKey);
  const sentryDsn = useSentryStore((state) => state.dsn);
  const postHogApiKey = usePostHogStore((state) => state.apiKey);
  const postHogHost = usePostHogStore((state) => state.host);

  useEffect(() => {
    // Initialize services
    console.log('RootLayout mounted, initializing services...');
  }, []);

  return (
    <Sentry.ErrorBoundary fallback={ErrorFallback}>
      <PostHogProvider apiKey={postHogApiKey} host={postHogHost}>
        <QueryClientProvider client={queryClient}>
          <StripeProvider
            publishableKey={stripePublishableKey}
            merchantIdentifier="merchant.com.findyourpassion"
            urlScheme="findyourpassion"
          >
            <ThemeProvider>
              <SafeAreaProvider>
                <GestureHandlerRootView style={{ flex: 1 }}>
                  <AuthProvider>
                    <LocationProvider>
                      <NotificationProvider>
                        <DatabaseProvider>
                          <StatusBar style="auto" />
                          <Stack
                            screenOptions={{
                              headerShown: false,
                              animation: 'slide_from_right',
                            }}
                          >
                            <Stack.Screen name="(auth)" />
                            <Stack.Screen name="(tabs)" />
                            <Stack.Screen name="activity/[id]" />
                            <Stack.Screen name="booking/[id]" />
                            <Stack.Screen name="search" />
                            <Stack.Screen name="profile" />
                          </Stack>
                        </DatabaseProvider>
                      </NotificationProvider>
                    </LocationProvider>
                  </AuthProvider>
                </GestureHandlerRootView>
              </SafeAreaProvider>
            </ThemeProvider>
          </StripeProvider>
        </QueryClientProvider>
      </PostHogProvider>
    </Sentry.ErrorBoundary>
  );
}

function ErrorFallback({ error, resetError }: { error: Error; resetError: () => void }) {
  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-neutral-900">
      <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
        Une erreur est survenue
      </Text>
      <Text className="text-sm text-neutral-600 dark:text-neutral-400 mb-6 text-center px-4">
        {error.message}
      </Text>
      <TouchableOpacity
        onPress={resetError}
        className="bg-primary-500 px-6 py-3 rounded-lg"
      >
        <Text className="text-white font-medium">Réessayer</Text>
      </TouchableOpacity>
    </View>
  );
}
