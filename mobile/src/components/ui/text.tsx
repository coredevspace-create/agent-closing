import { Text as RNText, type TextProps } from 'react-native';

import { useColors } from '@/theme/preferences';
import { type } from '@/theme/tokens';

type Props = TextProps & {
  variant?: keyof typeof type;
  color?: 'text' | 'textMuted' | 'accentText' | 'onAccent';
};

export function Text({ variant = 'body', color = 'text', style, ...rest }: Props) {
  const colors = useColors();
  return <RNText style={[type[variant], { color: colors[color] }, style]} {...rest} />;
}
