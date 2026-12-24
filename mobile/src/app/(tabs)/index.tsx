import { LayoutDashboard } from 'lucide-react-native';

import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';

export default function DashboardScreen() {
  return (
    <Screen title="Dashboard">
      <EmptyState
        icon={LayoutDashboard}
        title="Pas encore de statistiques"
        description="Tes chiffres s’afficheront ici dès que tes premiers prospects seront enregistrés."
      />
    </Screen>
  );
}
