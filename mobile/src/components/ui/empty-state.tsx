import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { useColors } from '@/theme/preferences';
import { radius, space } from '@/theme/tokens';

import { Text } from './text';

type Props = { icon: LucideIcon; title: string; description: string };

export function EmptyState({ icon: Icon, title, description }: Props) {
  const colors = useColors();
  return (
    <View style={styles.container}>
      <View style={[styles.icon, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Icon size={26} color={colors.accentText} strokeWidth={1.75} />
      </View>
      <Text variant="title" style={styles.centered}>
        {title}
      </Text>
      <Text color="textMuted" style={styles.centered}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    paddingHorizontal: space.lg,
    paddingBottom: space.xxl * 2,
  },
  icon: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.sm,
  },
  centered: { textAlign: 'center', maxWidth: 320 },
});
