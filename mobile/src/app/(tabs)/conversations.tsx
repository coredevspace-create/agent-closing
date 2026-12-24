import { MessagesSquare } from 'lucide-react-native';

import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';

export default function ConversationsScreen() {
  return (
    <Screen title="Conversations">
      <EmptyState
        icon={MessagesSquare}
        title="Aucune conversation"
        description="Les conversations que tu importeras de TikTok, Instagram, WhatsApp ou d’ailleurs seront réunies ici."
      />
    </Screen>
  );
}
