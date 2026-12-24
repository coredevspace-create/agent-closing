# AI Sales Agent

Application Android d'assistance au closing par message : import de conversations, CRM, mémoire par prospect et propositions de réponses par IA. L'envoi reste toujours manuel.

| Dossier | Contenu |
| --- | --- |
| `mobile/` | Application Expo (React Native, TypeScript, Expo Router) |
| `docs/ARCHITECTURE.md` | Architecture, modèle de données, sécurité, hébergement IA |
| `docs/AVANCEMENT.md` | État réel de chaque étape |

## Lancer l'application

Prérequis : Node 22, JDK 21 et le SDK Android (`ANDROID_HOME`).

```bash
cd mobile
npm install
npm run android   # compile et installe sur un téléphone branché ou un émulateur
```

`npm run web` ouvre un aperçu dans le navigateur, utile pour le design. Android reste la seule cible prise en charge.

## Vérifier

```bash
npm run check     # types, lint et tests
```

Le dossier natif `mobile/android/` est généré par Expo à partir de `mobile/app.json` et n'est pas versionné : toute configuration Android se fait dans `app.json`.
