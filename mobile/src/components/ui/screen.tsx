import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColors } from '@/theme/preferences';
import { space } from '@/theme/tokens';

import { Text } from './text';

type Props = { title: string; children: ReactNode; leading?: ReactNode; bottomInset?: boolean };

/** Écran défilant avec grand titre. `bottomInset` : écrans sans barre d'onglets. */
export function Screen({ title, children, leading, bottomInset = false }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + space.lg,
          paddingBottom: space.xl + (bottomInset ? insets.bottom : 0),
        },
      ]}>
      <View style={styles.header}>
        {leading}
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
      </View>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: space.lg, gap: space.xl },
  header: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  title: { flex: 1 },
});
