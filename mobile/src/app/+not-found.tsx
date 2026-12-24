import { useRouter } from 'expo-router';
import { Compass } from 'lucide-react-native';

import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <Screen title="Page introuvable" bottomInset>
      <EmptyState icon={Compass} title="Ce lien ne mène nulle part" description="Il est peut-être ancien ou incomplet." />
      <Button label="Revenir au Dashboard" onPress={() => router.replace('/')} />
    </Screen>
  );
}
