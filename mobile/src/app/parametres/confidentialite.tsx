import { BackButton } from '@/components/ui/back-button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';

/**
 * Décrit ce que fait la version installée, pas ce qui est prévu.
 * À mettre à jour dans le même commit que toute nouvelle collecte de données.
 */
const topics = [
  {
    title: 'Données enregistrées',
    body: 'Cette version enregistre uniquement tes préférences d’affichage, sur ce téléphone. Elle ne contient ni compte, ni prospect, ni conversation.',
  },
  {
    title: 'Données envoyées',
    body: 'L’application n’envoie aucune donnée à un serveur et n’intègre ni publicité ni outil de mesure d’audience.',
  },
  {
    title: 'Autorisations Android',
    body: 'L’application n’accède ni à tes contacts, ni à tes photos, ni à tes fichiers. Elle utilise l’accès réseau et la vibration, qu’Android accorde à l’installation.',
  },
  {
    title: 'Suppression',
    body: 'Désinstaller l’application efface tout ce qu’elle a enregistré. Rien n’est inclus dans la sauvegarde Android.',
  },
];

export default function PrivacyScreen() {
  return (
    <Screen title="Confidentialité" leading={<BackButton />} bottomInset>
      <Card>
        {topics.map(({ title, body }) => (
          <Text key={title} color="textMuted">
            <Text variant="heading">{title}</Text>
            {'\n'}
            {body}
          </Text>
        ))}
      </Card>
    </Screen>
  );
}
