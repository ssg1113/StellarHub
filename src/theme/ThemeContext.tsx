import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import { STORAGE_KEYS, getJSON, setJSON } from '@/services';
import { darkColors, lightColors } from './colors';
import { createTheme, type Theme } from './theme';

export type ThemeMode = 'light' | 'dark';

export interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const defaultTheme = createTheme(lightColors);

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  mode: 'light',
  isDark: false,
  setMode: () => undefined,
  toggleTheme: () => undefined,
});

function readStoredThemeMode(): ThemeMode | null {
  const saved = getJSON<string>(STORAGE_KEYS.THEME_MODE);
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return null;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({
  children,
}: ThemeProviderProps): React.JSX.Element {
  const systemColorScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const savedMode = readStoredThemeMode();
    if (savedMode) {
      return savedMode;
    }
    return systemColorScheme === 'dark' ? 'dark' : 'light';
  });

  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    setJSON<ThemeMode>(STORAGE_KEYS.THEME_MODE, nextMode);
  }, []);

  const toggleTheme = useCallback(() => {
    setModeState(prev => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      setJSON<ThemeMode>(STORAGE_KEYS.THEME_MODE, next);
      return next;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(() => {
    const activeTheme = createTheme(mode === 'dark' ? darkColors : lightColors);
    return {
      theme: activeTheme,
      mode,
      isDark: mode === 'dark',
      setMode,
      toggleTheme,
    };
  }, [mode, setMode, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
