import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useColors } from '@/theme/preferences';
import { space, touchTarget } from '@/theme/tokens';

import { PressableScale } from './pressable-scale';
import { Text } from './text';

type Props = {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
  onPress?: () => void;
};

export function ListRow({ icon: Icon, title, subtitle, trailing, onPress }: Props) {
  const colors = useColors();
  const content = (
    <>
      <Icon size={20} color={colors.textMuted} strokeWidth={1.75} />
      <View style={styles.texts}>
        <Text variant="heading">{title}</Text>
        {subtitle && (
          <Text variant="caption" color="textMuted">
            {subtitle}
          </Text>
        )}
      </View>
      {trailing}
      {onPress && <ChevronRight size={18} color={colors.textMuted} />}
    </>
  );
  return onPress ? (
    <PressableScale onPress={onPress} style={styles.row}>
      {content}
    </PressableScale>
  ) : (
    <View style={styles.row}>{content}</View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: touchTarget, flexDirection: 'row', alignItems: 'center', gap: space.md },
  texts: { flex: 1 },
});
