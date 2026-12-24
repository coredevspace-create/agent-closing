# Avancement

| Étape | État |
| --- | --- |
| 1. Analyse et architecture | Faite |
| 2. Projet mobile et design | Faite, essai sur téléphone à confirmer |
| 3. Authentification et backend | À faire |
| 4. CRM, fiches prospects et fiches SaaS | À faire |
| 5. Trois méthodes d'import | À faire |
| 6. Moteur IA, mémoire et lexique | À faire |
| 7. Conversation et closing | À faire |
| 8. Statistiques et retours | À faire |
| 9. Sécurité et tests | À faire |
| 10. Publication | À faire |

## Ce qui fonctionne (étape 2)

- Navigation à cinq onglets, écran d'erreur et page introuvable.
- Thèmes sombre (par défaut), clair et système ; vibrations désactivables ; choix enregistrés.
- Écran de confidentialité décrivant la version installée.
- Icône, icône adaptative, icône monochrome et splash screen.
- Galerie de composants avec données d'exemple, en développement uniquement.

Dashboard, Conversations, Prospects et Agent IA sont des états vides : ils ne proposent aucune action tant qu'elle n'existe pas.

## Vérifié le 24 décembre 2026

- Types, lint et 57 tests, dont le contraste WCAG AA des deux thèmes.
- Compilation de l'APK et de l'AAB en mode release, cible API 36, alignement 16 Ko.
- Autorisations de l'APK : réseau et vibration, plus une autorisation interne d'AndroidX.
- Essai séparé, non intégré : `expo-sharing` (texte et images) et ML Kit OCR 2.0.0 compilent avec cette version d'Expo. L'APK passe de 35 à 50 Mo (arm64).

## Non vérifié

- Exécution sur un vrai téléphone : l'environnement de développement n'a pas d'émulateur. Les écrans ont été contrôlés dans un navigateur.
- Réception réelle d'un partage et qualité de l'OCR : à mesurer à l'étape 5.
- L'AAB est signé avec une clé de test ; la clé de publication sera créée à l'étape 10.

## Prérequis de l'étape 3

- Un projet Supabase gratuit, région UE (Paris ou Francfort).
