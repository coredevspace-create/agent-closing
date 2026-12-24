import { StyleSheet, View } from 'react-native';

import { Badge } from '@/components/ui/badge';
import { Text } from '@/components/ui/text';
import { initials, platforms, prospectStatuses, type Platform, type ProspectStatus } from '@/domain/crm';
import { useColors } from '@/theme/preferences';
import { radius, space } from '@/theme/tokens';

type Props = {
  name: string;
  platform: Platform;
  status: ProspectStatus;
  lastMessage: string;
  lastInteraction: string;
};

export function ProspectRow({ name, platform, status, lastMessage, lastInteraction }: Props) {
  const colors = useColors();
  return (
    <View style={styles.row}>
      <View style={[styles.avatar, { backgroundColor: colors.surfaceRaised }]}>
        <Text variant="label">{initials(name)}</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.line}>
          <Text variant="heading" numberOfLines={1} style={styles.name}>
            {name}
          </Text>
          <Text variant="caption" color="textMuted">
            {lastInteraction}
          </Text>
        </View>
        <Text variant="label" color="textMuted" numberOfLines={1}>
          {lastMessage}
        </Text>
        <View style={styles.badges}>
          <Badge label={prospectStatuses[status].label} tone={prospectStatuses[status].tone} />
          <Badge label={platforms[platform]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.md },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1, gap: 2 },
  line: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  name: { flex: 1 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs + 2, marginTop: space.xs },
});
