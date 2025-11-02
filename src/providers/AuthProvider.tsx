import React, { createContext, useContext, useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

import { useAuthStore } from '@/stores/authStore';
import { authService } from '@/services/authService';

interface AuthContextType {
  isLoading: boolean;
  isAuthenticated: boolean;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isChecking, setIsChecking] = useState(true);
  const { isAuthenticated, token, checkAuth, setLoading } = useAuthStore();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setLoading(true);
        await checkAuth();
      } catch (error) {
        console.error('Auth initialization error:', error);
      } finally {
        setLoading(false);
        setIsChecking(false);
      }
    };

    initializeAuth();
  }, []);

  // Set up token refresh interval
  useEffect(() => {
    if (!token) return;

    const interval = setInterval(async () => {
      try {
        await authService.validateToken(token);
      } catch (error) {
        console.error('Token validation failed:', error);
        useAuthStore.getState().clearAuth();
      }
    }, 1000 * 60 * 30); // Check every 30 minutes

    return () => clearInterval(interval);
  }, [token]);

  if (isChecking) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-neutral-900">
        <ActivityIndicator size="large" color="#ef4444" />
        <Text className="mt-4 text-neutral-600 dark:text-neutral-400">
          Vérification de l'authentification...
        </Text>
      </View>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        isLoading: isChecking,
        isAuthenticated,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
