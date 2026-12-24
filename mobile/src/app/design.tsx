import { Redirect } from 'expo-router';
import { Copy, Pencil, RefreshCw } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { MessageBubble } from '@/components/crm/message-bubble';
import { ProspectRow } from '@/components/crm/prospect-row';
import { StatCard } from '@/components/crm/stat-card';
import { BackButton } from '@/components/ui/back-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { Text } from '@/components/ui/text';
import { prospectStatuses } from '@/domain/crm';
import { space } from '@/theme/tokens';

const noop = () => {};

/** Galerie des composants, avec des données d'exemple. Inaccessible dans la version publiée. */
export default function DesignScreen() {
  if (!__DEV__) return <Redirect href="/" />;
  return (
    <Screen title="Aperçu du design" leading={<BackButton />} bottomInset>
      <Badge label="Données d’exemple : rien n’est connecté ici" tone="warning" />
      <Section title="Statistiques">
        <View style={styles.wrap}>
          <StatCard label="Prospects" value="128" />
          <StatCard label="À relancer" value="9" />
        </View>
      </Section>
      <Section title="Prospects">
        <Card style={styles.list}>
          <ProspectRow
            name="Prospect A"
            platform="tiktok"
            status="interested"
            lastMessage="ok et ça marche avec shopify ?"
            lastInteraction="14:32"
          />
          <ProspectRow
            name="Prospect B"
            platform="linkedin"
            status="to_follow_up"
            lastMessage="Je regarde ça avec mon associé."
            lastInteraction="Lundi"
          />
        </Card>
      </Section>
      <Section title="Conversation">
        <MessageBubble direction="received" body="jsp trop, c’est combien ton truc ?" time="14:30" />
        <MessageBubble
          direction="sent"
          body="Ça dépend de ton volume. Tu gères combien de messages par jour en ce moment ?"
          time="14:31"
        />
      </Section>
      <Section title="Réponse proposée">
        <Card>
          <Text>
            Oui, ça marche avec Shopify. Tu perds surtout du temps sur les relances ou sur les premières
            réponses ?
          </Text>
          <Button label="Copier la réponse" icon={Copy} onPress={noop} />
          <View style={styles.actions}>
            <View style={styles.action}>
              <Button label="Régénérer" icon={RefreshCw} variant="secondary" onPress={noop} />
            </View>
            <View style={styles.action}>
              <Button label="Modifier" icon={Pencil} variant="secondary" onPress={noop} />
            </View>
          </View>
        </Card>
      </Section>
      <Section title="Statuts commerciaux">
        <View style={styles.wrap}>
          {Object.values(prospectStatuses).map(({ label, tone }) => (
            <Badge key={label} label={label} tone={tone} />
          ))}
        </View>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  list: { gap: space.xl },
  actions: { flexDirection: 'row', gap: space.sm },
  action: { flex: 1 },
});
