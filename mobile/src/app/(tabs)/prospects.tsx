import { ContactRound } from 'lucide-react-native';

import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';

export default function ProspectsScreen() {
  return (
    <Screen title="Prospects">
      <EmptyState
        icon={ContactRound}
        title="Aucun prospect"
        description="Chaque prospect aura sa fiche, son historique et sa propre mémoire."
      />
    </Screen>
  );
}
