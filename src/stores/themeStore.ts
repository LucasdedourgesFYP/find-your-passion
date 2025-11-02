import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Appearance } from 'react-native';

import type { Theme } from '@/types';

interface ThemeStore {
  theme: 'light' | 'dark' | 'auto';
  systemTheme: 'light' | 'dark';
  isLoading: boolean;

  // Actions
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
  setSystemTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  
  // Getters
  getCurrentTheme: () => 'light' | 'dark';
  getThemeConfig: () => Theme;
}

const lightTheme: Theme = {
  colors: {
    primary: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
    },
    secondary: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    accent: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
    },
    neutral: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
    },
    background: '#ffffff',
    surface: '#fafafa',
    text: '#171717',
    textSecondary: '#525252',
    border: '#e5e5e5',
    error: '#dc2626',
    success: '#16a34a',
    warning: '#d97706',
  },
  fonts: {
    family: 'Inter',
    sizes: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 30,
      '4xl': 36,
      '5xl': 48,
      '6xl': 60,
    },
    weights: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  spacing: {
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
    16: 64,
    20: 80,
    24: 96,
    32: 128,
  },
  borderRadius: {
    none: 0,
    sm: 2,
    default: 4,
    md: 6,
    lg: 8,
    xl: 12,
    '2xl': 16,
    '3xl': 24,
    full: 9999,
  },
};

const darkTheme: Theme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    primary: {
      50: '#7f1d1d',
      100: '#991b1b',
      200: '#b91c1c',
      300: '#dc2626',
      400: '#ef4444',
      500: '#f87171',
      600: '#fca5a5',
      700: '#fecaca',
      800: '#fee2e2',
      900: '#fef2f2',
    },
    background: '#171717',
    surface: '#262626',
    text: '#fafafa',
    textSecondary: '#a3a3a3',
    border: '#404040',
  },
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: 'auto',
      systemTheme: Appearance.getColorScheme() || 'light',
      isLoading: false,

      // Actions
      setTheme: (theme: 'light' | 'dark' | 'auto') => {
        set({ theme });
      },

      setSystemTheme: (systemTheme: 'light' | 'dark') => {
        set({ systemTheme });
      },

      toggleTheme: () => {
        const currentTheme = get().getCurrentTheme();
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        set({ theme: newTheme });
      },

      // Getters
      getCurrentTheme: () => {
        const { theme, systemTheme } = get();
        return theme === 'auto' ? systemTheme : theme;
      },

      getThemeConfig: () => {
        const currentTheme = get().getCurrentTheme();
        return currentTheme === 'light' ? lightTheme : darkTheme;
      },
    }),
    {
      name: 'theme-storage',
      version: 1,
    }
  )
);

// Listen to system theme changes
Appearance.addChangeListener(({ colorScheme }) => {
  useThemeStore.getState().setSystemTheme(colorScheme || 'light');
});
