import { Sparkles } from 'lucide-react-native';

import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';

export default function AgentScreen() {
  return (
    <Screen title="Agent IA">
      <EmptyState
        icon={Sparkles}
        title="L’agent n’est pas encore connecté"
        description="Il analysera tes conversations et te proposera des réponses. Tu gardes toujours la main sur l’envoi."
      />
    </Screen>
  );
}
