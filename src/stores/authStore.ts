import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';

import type { User, AuthState } from '@/types';
import { authService } from '@/services/authService';

interface AuthStore extends AuthState {
  // Actions
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  
  // Auth methods
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  checkAuth: () => Promise<void>;
  
  // Social auth
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  loginWithMagicLink: (email: string) => Promise<void>;
  
  // Profile management
  updateProfile: (data: Partial<User>) => Promise<void>;
  updatePreferences: (preferences: User['preferences']) => Promise<void>;
  
  // Utils
  clearAuth: () => void;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

const secureStorage = {
  getItem: async (name: string) => {
    try {
      return await SecureStore.getItemAsync(name);
    } catch (error) {
      console.error('SecureStore get error:', error);
      return null;
    }
  },
  setItem: async (name: string, value: string) => {
    try {
      await SecureStore.setItemAsync(name, value);
    } catch (error) {
      console.error('SecureStore set error:', error);
    }
  },
  removeItem: async (name: string) => {
    try {
      await SecureStore.deleteItemAsync(name);
    } catch (error) {
      console.error('SecureStore remove error:', error);
    }
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      token: null,

      // Actions
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setLoading: (loading) => set({ isLoading: loading }),

      // Auth methods
      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await authService.login(email, password);
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      register: async (userData: RegisterData) => {
        set({ isLoading: true });
        try {
          const response = await authService.register(userData);
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          await authService.logout();
          get().clearAuth();
        } catch (error) {
          console.error('Logout error:', error);
          get().clearAuth();
        } finally {
          set({ isLoading: false });
        }
      },

      refreshToken: async () => {
        const token = get().token;
        if (!token) return;

        try {
          const response = await authService.refreshToken(token);
          set({ token: response.token });
        } catch (error) {
          console.error('Token refresh failed:', error);
          get().clearAuth();
        }
      },

      checkAuth: async () => {
        const token = get().token;
        if (!token) {
          get().clearAuth();
          return;
        }

        try {
          const isValid = await authService.validateToken(token);
          if (!isValid) {
            get().clearAuth();
          }
        } catch (error) {
          console.error('Auth check failed:', error);
          get().clearAuth();
        }
      },

      // Social auth
      loginWithGoogle: async () => {
        set({ isLoading: true });
        try {
          const response = await authService.loginWithGoogle();
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      loginWithApple: async () => {
        set({ isLoading: true });
        try {
          const response = await authService.loginWithApple();
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      loginWithMagicLink: async (email: string) => {
        set({ isLoading: true });
        try {
          await authService.sendMagicLink(email);
          set({ isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      // Profile management
      updateProfile: async (data: Partial<User>) => {
        const user = get().user;
        if (!user) return;

        try {
          const updatedUser = await authService.updateProfile(user.id, data);
          set({ user: updatedUser });
        } catch (error) {
          console.error('Profile update failed:', error);
          throw error;
        }
      },

      updatePreferences: async (preferences: User['preferences']) => {
        const user = get().user;
        if (!user) return;

        try {
          const updatedUser = await authService.updatePreferences(user.id, preferences);
          set({ user: updatedUser });
        } catch (error) {
          console.error('Preferences update failed:', error);
          throw error;
        }
      },

      // Utils
      clearAuth: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => secureStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
