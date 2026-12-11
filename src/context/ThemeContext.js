import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, LightColors, DarkColors } from '../theme/colors';

const THEME_KEY = '@auratech:theme';

const ThemeContext = createContext({
  isDark: false,
  colors: LightColors,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  const syncGlobalColors = (darkMode) => {
    const palette = darkMode ? DarkColors : LightColors;
    Object.assign(Colors, palette);
  };

  useEffect(() => {
    const loadSavedTheme = async () => {
      try {
        const saved = await AsyncStorage.getItem(THEME_KEY);
        if (saved === 'dark') {
          syncGlobalColors(true);
          setIsDark(true);
        }
      } catch (e) {}
    };
    loadSavedTheme();
  }, []);

  const toggleTheme = async () => {
    const next = !isDark;
    syncGlobalColors(next);
    setIsDark(next);
    try {
      await AsyncStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
    } catch (e) {}
  };

  const colors = isDark ? DarkColors : LightColors;

  return (
    <ThemeContext.Provider value={{ isDark, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);