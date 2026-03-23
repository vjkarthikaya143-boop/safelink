import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { useAppStore, ThemeMode } from '@/store/useAppStore';

interface ThemeContextType {
  isDark: boolean;
  isAmoled: boolean;
  colors: typeof lightColors;
  theme: ThemeMode;
}

const lightColors = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  surfaceElevated: '#FFFFFF',
  text: '#111111',
  textSecondary: '#666666',
  primary: '#FF4757',
  primaryDark: '#C0392B',
  border: '#E5E5E5',
  success: '#27AE60',
  warning: '#F39C12',
  error: '#E74C3C',
  card: '#FFFFFF',
  tabBar: '#F8F9FA',
  tabBarBorder: '#E5E5E5',
};

const darkColors = {
  background: '#111111',
  surface: '#1A1A1A',
  surfaceElevated: '#252525',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  primary: '#FF4757',
  primaryDark: '#C0392B',
  border: '#333333',
  success: '#27AE60',
  warning: '#F39C12',
  error: '#E74C3C',
  card: '#1A1A1A',
  tabBar: '#1A1A1A',
  tabBarBorder: '#333333',
};

const amoledColors = {
  ...darkColors,
  background: '#000000',
  surface: '#0A0A0A',
  surfaceElevated: '#151515',
  card: '#0A0A0A',
  tabBar: '#000000',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, themeSettings } = useAppStore();
  const systemColorScheme = useColorScheme();

  const isDark =
    theme === 'system'
      ? systemColorScheme === 'dark'
      : theme === 'dark' || theme === 'amoled';
  const isAmoled = theme === 'amoled';

  const colors = isAmoled ? amoledColors : isDark ? darkColors : lightColors;

  useEffect(() => {
    if (theme === 'system') {
      const root = document?.getElementById('root');
      if (root) {
        root.classList.toggle('dark', systemColorScheme === 'dark');
      }
    } else {
      const root = document?.getElementById('root');
      if (root) {
        root.classList.toggle('dark', isDark);
      }
    }
  }, [theme, systemColorScheme, isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, isAmoled, colors, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
