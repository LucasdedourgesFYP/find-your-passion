import { useContext } from 'react';
import { useThemeContext } from '@/providers/ThemeProvider';
import { useThemeStore } from '@/stores/themeStore';

export function useTheme() {
  const themeContext = useThemeContext();
  const themeStore = useThemeStore();

  return {
    theme: themeContext.theme,
    colors: themeContext.config.colors,
    fonts: themeContext.config.fonts,
    isDark: themeContext.isDark,
    setTheme: themeStore.setTheme,
    toggleTheme: themeStore.toggleTheme,
  };
}
