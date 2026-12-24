import * as Haptics from 'expo-haptics';
import { Platform, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { usePreferences } from '@/theme/preferences';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle> };

/** Zone tactile commune : léger enfoncement et vibration (désactivable). */
export function PressableScale({ style, onPress, ...rest }: Props) {
  const { preferences } = usePreferences();
  const reducedMotion = useReducedMotion();
  const pressed = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 1 - pressed.get() * 0.15,
    transform: [{ scale: reducedMotion ? 1 : 1 - pressed.get() * 0.02 }],
  }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      onPressIn={() => pressed.set(withTiming(1, { duration: 80 }))}
      onPressOut={() => pressed.set(withTiming(0, { duration: 160 }))}
      onPress={(event) => {
        if (preferences.haptics && Platform.OS === 'android') {
          void Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Context_Click).catch(() => {});
        }
        onPress?.(event);
      }}
      style={[style, animatedStyle]}
      {...rest}
    />
  );
}
