import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_STORAGE_KEY = '@bsm447_k24_theme';

export const darkColors = {
  isDark: true,
  background: '#0B0E14',
  card: '#161B26',
  cardAlt: '#1F2937',
  border: '#1F2937',
  text: '#F9FAFB',
  subtext: '#9CA3AF',
  accent: '#FFE81F',
  accentText: '#0B0E14',
  danger: '#DC2626',
};

export const lightColors = {
  isDark: false,
  background: '#F3F4F6',
  card: '#FFFFFF',
  cardAlt: '#E5E7EB',
  border: '#D1D5DB',
  text: '#111827',
  subtext: '#4B5563',
  accent: '#1E3A8A',
  accentText: '#FFFFFF',
  danger: '#DC2626',
};

const ThemeContext = createContext({
  isLight: false,
  colors: darkColors,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(THEME_STORAGE_KEY).then((savedTheme) => {
      if (savedTheme === 'light') {
        setIsLight(true);
      }
    });
  }, []);

  const toggleTheme = async () => {
    const nextValue = !isLight;
    setIsLight(nextValue);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, nextValue ? 'light' : 'dark');
    } catch (error) {
      console.error('Tema kaydedilirken hata oluştu:', error);
    }
  };

  const colors = isLight ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ isLight, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}