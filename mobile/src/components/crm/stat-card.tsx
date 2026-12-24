import { StyleSheet } from 'react-native';

import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { space } from '@/theme/tokens';

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card style={styles.card}>
      <Text variant="display" style={styles.value}>
        {value}
      </Text>
      <Text variant="caption" color="textMuted">
        {label}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexGrow: 1, flexBasis: '45%', gap: space.xs },
  value: { fontVariant: ['tabular-nums'] },
});
