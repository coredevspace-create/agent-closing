import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { defaultPreferences, parsePreferences } from '@/theme/preferences';

beforeEach(() => AsyncStorage.clear());

describe('parsePreferences', () => {
  it.each([null, '', 'pas du json', 'null', '[]', '{"themeMode":"rose","haptics":"oui"}'])(
    'revient aux valeurs par défaut pour %p',
    (raw) => expect(parsePreferences(raw)).toEqual(defaultPreferences),
  );

  it('conserve les valeurs valides', () => {
    expect(parsePreferences('{"themeMode":"light","haptics":false}')).toEqual({
      themeMode: 'light',
      haptics: false,
    });
  });
});

describe('navigation', () => {
  it.each([
    ['/', 'Pas encore de statistiques'],
    ['/conversations', 'Aucune conversation'],
    ['/prospects', 'Aucun prospect'],
    ['/agent', 'L’agent n’est pas encore connecté'],
    ['/parametres', 'Vibrations'],
    ['/parametres/confidentialite', 'Données enregistrées'],
    ['/design', 'Statuts commerciaux'],
    ['/inconnu', 'Ce lien ne mène nulle part'],
  ])('%s affiche son écran', async (initialUrl, expected) => {
    await renderRouter('./src/app', { initialUrl });
    expect(await screen.findByText(new RegExp(expected))).toBeTruthy();
  });

  it('enregistre le thème choisi', async () => {
    await renderRouter('./src/app', { initialUrl: '/parametres' });
    await fireEvent.press(await screen.findByRole('radio', { name: 'Clair' }));
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Clair' })).toBeChecked());
    expect(parsePreferences(await AsyncStorage.getItem('preferences.v1')).themeMode).toBe('light');
  });
});
