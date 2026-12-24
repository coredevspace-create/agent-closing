import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

import { useColors } from '@/theme/preferences';
import { radius, space, touchTarget } from '@/theme/tokens';

import { PressableScale } from './pressable-scale';
import { Text } from './text';

type Props = {
  label: string;
  onPress: () => void;
  icon?: LucideIcon;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
};

export function Button({ label, onPress, icon: Icon, variant = 'primary', disabled = false }: Props) {
  const colors = useColors();
  const primary = variant === 'primary';
  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityState={{ disabled }}
      style={[
        styles.button,
        { backgroundColor: primary ? colors.accent : colors.surfaceRaised },
        disabled && styles.disabled,
      ]}>
      {Icon && <Icon size={18} color={primary ? colors.onAccent : colors.text} />}
      <Text variant="label" color={primary ? 'onAccent' : 'text'}>
        {label}
      </Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    borderRadius: radius.md,
    paddingHorizontal: space.lg,
  },
  disabled: { opacity: 0.4 },
});
