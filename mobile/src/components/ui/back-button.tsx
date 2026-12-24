import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

import { useColors } from '@/theme/preferences';
import { touchTarget } from '@/theme/tokens';

import { PressableScale } from './pressable-scale';

export function BackButton() {
  const router = useRouter();
  const colors = useColors();
  return (
    <PressableScale
      accessibilityLabel="Retour"
      hitSlop={{ left: 6, right: 6 }}
      onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      style={styles.button}>
      <ArrowLeft size={24} color={colors.text} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: { width: 36, height: touchTarget, justifyContent: 'center' },
});
