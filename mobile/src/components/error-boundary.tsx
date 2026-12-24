import type { ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { dark, radius, space, touchTarget } from '@/theme/tokens';

/** Volontairement sans contexte ni police chargée : doit s'afficher même si eux échouent. */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        Cet écran a rencontré un problème
      </Text>
      <Text style={styles.message}>{error.message}</Text>
      <Pressable accessibilityRole="button" onPress={() => void retry()} style={styles.button}>
        <Text style={styles.buttonLabel}>Réessayer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: space.lg,
    padding: space.xl,
    backgroundColor: dark.background,
  },
  title: { color: dark.text, fontSize: 20, fontWeight: '600' },
  message: { color: dark.textMuted, fontSize: 15, lineHeight: 22 },
  button: {
    minHeight: touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: dark.accent,
  },
  buttonLabel: { color: dark.onAccent, fontSize: 15, fontWeight: '600' },
});
