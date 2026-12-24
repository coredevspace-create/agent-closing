import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { dark, light, type Palette } from './tokens';

export const themeModes = ['dark', 'light', 'system'] as const;
export type ThemeMode = (typeof themeModes)[number];

export type Preferences = { themeMode: ThemeMode; haptics: boolean };

export const defaultPreferences: Preferences = { themeMode: 'dark', haptics: true };

const STORAGE_KEY = 'preferences.v1';

/** Lit des préférences stockées sans jamais faire confiance à leur forme. */
export function parsePreferences(raw: string | null): Preferences {
  if (!raw) return defaultPreferences;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== 'object' || value === null) return defaultPreferences;
    const { themeMode, haptics } = value as Record<string, unknown>;
    return {
      themeMode: themeModes.find((mode) => mode === themeMode) ?? defaultPreferences.themeMode,
      haptics: typeof haptics === 'boolean' ? haptics : defaultPreferences.haptics,
    };
  } catch {
    return defaultPreferences;
  }
}

type ContextValue = {
  preferences: Preferences;
  updatePreferences: (patch: Partial<Preferences>) => void;
  colors: Palette;
  isDark: boolean;
};

const PreferencesContext = createContext<ContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [preferences, setPreferences] = useState<Preferences | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(parsePreferences, () => defaultPreferences)
      .then(setPreferences);
  }, []);

  // Le splash screen reste affiché pendant cette lecture : aucun flash de thème.
  if (!preferences) return null;

  const isDark =
    preferences.themeMode === 'system' ? systemScheme !== 'light' : preferences.themeMode === 'dark';

  const updatePreferences = (patch: Partial<Preferences>) => {
    const next = { ...preferences, ...patch };
    setPreferences(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((error) => {
      console.warn('Préférences non enregistrées', error);
    });
  };

  return (
    <PreferencesContext value={{ preferences, updatePreferences, colors: isDark ? dark : light, isDark }}>
      {children}
    </PreferencesContext>
  );
}

export function usePreferences() {
  const value = use(PreferencesContext);
  if (!value) throw new Error('usePreferences doit être utilisé dans PreferencesProvider');
  return value;
}

export const useColors = () => usePreferences().colors;
