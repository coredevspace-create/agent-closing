import { StyleSheet, View } from 'react-native';

import { useColors } from '@/theme/preferences';
import { radius, space, type ToneName } from '@/theme/tokens';

import { Text } from './text';

export function Badge({ label, tone = 'neutral' }: { label: string; tone?: ToneName }) {
  const { fg, bg } = useColors().tones[tone];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text variant="caption" style={{ color: fg }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingHorizontal: space.sm + 2,
    paddingVertical: 3,
  },
});
