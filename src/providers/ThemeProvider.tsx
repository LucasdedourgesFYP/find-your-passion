import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

import { useThemeStore } from '@/stores/themeStore';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { theme, getCurrentTheme, getThemeConfig } = useThemeStore();
  const currentTheme = getCurrentTheme();
  const themeConfig = getThemeConfig();

  useEffect(() => {
    // Apply theme to root element for NativeWind
    const root = document.documentElement;
    if (root) {
      if (currentTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [currentTheme]);

  // Provide theme context to children
  const themeContext = {
    theme: currentTheme,
    config: themeConfig,
    isDark: currentTheme === 'dark',
  };

  return (
    <ThemeContext.Provider value={themeContext}>
      {children}
    </ThemeContext.Provider>
  );
}

const ThemeContext = React.createContext<{
  theme: 'light' | 'dark';
  config: any;
  isDark: boolean;
} | null>(null);

export function useThemeContext() {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
}
