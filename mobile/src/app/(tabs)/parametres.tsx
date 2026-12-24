import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Info, Palette, ShieldCheck, Vibrate } from 'lucide-react-native';
import { Switch } from 'react-native';

import { Card } from '@/components/ui/card';
import { ListRow } from '@/components/ui/list-row';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { Segmented } from '@/components/ui/segmented';
import { usePreferences, type ThemeMode } from '@/theme/preferences';

const themeOptions: { value: ThemeMode; label: string }[] = [
  { value: 'dark', label: 'Sombre' },
  { value: 'light', label: 'Clair' },
  { value: 'system', label: 'Système' },
];

export default function SettingsScreen() {
  const router = useRouter();
  const { preferences, updatePreferences, colors } = usePreferences();
  return (
    <Screen title="Paramètres">
      <Section title="Affichage">
        <Card>
          <Segmented
            label="Thème"
            options={themeOptions}
            value={preferences.themeMode}
            onChange={(themeMode) => updatePreferences({ themeMode })}
          />
          <ListRow
            icon={Vibrate}
            title="Vibrations"
            subtitle="Léger retour au toucher des boutons"
            trailing={
              <Switch
                accessibilityLabel="Vibrations"
                value={preferences.haptics}
                onValueChange={(haptics) => updatePreferences({ haptics })}
                trackColor={{ true: colors.accent, false: colors.border }}
                thumbColor={preferences.haptics ? colors.onAccent : colors.textMuted}
              />
            }
          />
        </Card>
      </Section>
      <Section title="Application">
        <Card>
          <ListRow
            icon={ShieldCheck}
            title="Confidentialité"
            subtitle="Données enregistrées et autorisations"
            onPress={() => router.push('/parametres/confidentialite')}
          />
          {__DEV__ && (
            <ListRow
              icon={Palette}
              title="Aperçu du design"
              subtitle="Version de développement uniquement"
              onPress={() => router.push('/design')}
            />
          )}
          <ListRow icon={Info} title="Version" subtitle={Constants.expoConfig?.version ?? 'Inconnue'} />
        </Card>
      </Section>
    </Screen>
  );
}
