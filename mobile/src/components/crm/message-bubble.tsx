import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { useColors } from '@/theme/preferences';
import { radius, space } from '@/theme/tokens';

type Props = { direction: 'sent' | 'received'; body: string; time?: string };

export function MessageBubble({ direction, body, time }: Props) {
  const colors = useColors();
  const sent = direction === 'sent';
  return (
    <View
      accessible
      accessibilityLabel={`${sent ? 'Envoyé' : 'Reçu'}${time ? ` à ${time}` : ''} : ${body}`}
      style={[
        styles.bubble,
        sent
          ? { alignSelf: 'flex-end', borderBottomRightRadius: 6, backgroundColor: colors.accentSoft }
          : {
              alignSelf: 'flex-start',
              borderBottomLeftRadius: 6,
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: 1,
            },
      ]}>
      <Text>{body}</Text>
      {time && (
        <Text variant="caption" color="textMuted" style={styles.time}>
          {time}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { maxWidth: '84%', borderRadius: radius.lg, paddingHorizontal: 14, paddingVertical: space.sm },
  time: { alignSelf: 'flex-end' },
});
