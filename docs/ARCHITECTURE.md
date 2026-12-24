# Architecture

Tarifs et quotas vérifiés le 24 décembre 2026 sur les pages officielles liées en fin de document. Ils changent souvent : les relire avant l'étape 6.

## Vue d'ensemble

```
Téléphone (Expo)                     Supabase (région UE)                      Moteur IA
┌──────────────────────┐   HTTPS    ┌───────────────────────────────┐
│ Import : partage,    │  jeton     │ Auth                          │  clé    ┌─────────────────────┐
│ collage, captures    │  utilisa-  │ PostgreSQL + RLS              │  secrète│ A. API gratuite     │
│ OCR sur l'appareil   │  teur      │ Storage privé                 ├────────►│ (modèles ouverts)   │
│ CRM, conversations   ├───────────►│ Edge Functions                │         └─────────────────────┘
│ Validation manuelle  │            │  · analyse → file `ai_jobs`   │  va     ┌─────────────────────┐
└──────────────────────┘◄───────────┤ Realtime : résultat prêt      │◄────────┤ B. Worker + Ollama  │
                                    └───────────────────────────────┘ chercher│ (ton serveur)       │
                                                                              └─────────────────────┘
```

Principes :

1. **Le téléphone ne parle qu'à Supabase.** Il ne connaît ni clé IA, ni adresse Ollama, ni nom de fournisseur.
2. **L'analyse est asynchrone.** L'app crée une tâche, le résultat arrive par Realtime. Un modèle lent ne bloque rien et une app fermée ne perd rien.
3. **Ollama n'est jamais exposé à Internet.** Un petit worker placé à côté d'Ollama vient chercher les tâches ; aucun port entrant n'est ouvert.
4. **Changer de modèle est un réglage serveur.** Ollama, Groq et Cloudflare proposent une API compatible OpenAI : un seul adaptateur suffit (URL, modèle, clé), sans republier l'app.

## Hébergement IA : compromis

**Il n'existe pas aujourd'hui d'hébergement gratuit, permanent et rapide pour Ollama.** Les options réelles :

| Option | Gratuit | Capacité | Limite principale |
| --- | --- | --- | --- |
| **Cloudflare Workers AI** | 10 000 neurones par jour | voir ci-dessous | Conversations traitées par un tiers, sans conservation ni entraînement selon Cloudflare |
| **Groq** | 100 requêtes et 200 000 jetons par jour | ≈ 40 analyses/jour, ≈ 1 par minute (8 000 jetons/min) | Quota récemment réduit ; journaux possibles jusqu'à 30 jours, désactivables |
| **Ollama sur Oracle Always Free** | 2 OCPU ARM, 12 Go (au lieu de 4 et 24 auparavant) | petits modèles seulement, sans GPU | Lent (à mesurer), moins bon en français familier, instance récupérable si inactive |
| **Ollama Cloud** | Non | selon crédit | Paiement au jeton |
| **Ollama sur ton PC** | Oui | selon ta carte graphique | Indisponible PC éteint |

Estimation Cloudflare, pour une analyse de 4 000 jetons lus et 900 écrits, raisonnement compris :

| Modèle ouvert | Neurones par analyse | Analyses par jour |
| --- | --- | --- |
| `gpt-oss-120b` | ≈ 189 | ≈ 53 |
| `gemma-4-26b-a4b` | ≈ 61 | ≈ 160 |
| `qwen3-30b-a3b` | ≈ 46 | ≈ 215 |

### Recommandation

- **Principal : Cloudflare Workers AI.** Quota le plus utile, engagements de confidentialité les plus nets, refus de service plutôt que facturation au-delà du quota gratuit.
- **Secours : Groq**, quand le quota principal est épuisé.
- **Optionnel : worker Ollama**, sur ton PC, un serveur Oracle ou un serveur loué. C'est la seule voie où les conversations ne passent par aucun fournisseur d'IA.

Le modèle sera choisi à l'étape 6 sur un jeu de conversations françaises de test, pas sur sa réputation. Si tous les quotas sont épuisés, la tâche échoue avec un message clair ; aucune réponse de remplacement n'est fabriquée.

Pour un SaaS vendu à d'autres utilisateurs, ces offres gratuites ne suffiront pas : il faudra un modèle payé à l'usage ou un serveur GPU, et des quotas par utilisateur.

## Supabase gratuit : limites à connaître

| Limite | Conséquence |
| --- | --- |
| Mise en pause après une semaine d'activité trop faible | Réactivation manuelle ; sans effet en usage quotidien |
| Aucune sauvegarde automatique | Export chiffré planifié, à livrer à l'étape 9 |
| 500 Mo de base, 1 Go de fichiers | Large pour du texte ; les captures ne sont pas conservées par défaut |
| Fonctions limitées à 150 s | D'où la file de tâches ; un Ollama sur processeur passe par le worker |

## Modèle de données

Chaque table porte `user_id`. Les identifiants de statut et de plateforme sont ceux de `mobile/src/domain/crm.ts`.

| Table | Rôle |
| --- | --- |
| `products` | Fiches SaaS : cible, fonctionnalités, tarifs, arguments, FAQ, objections, URL |
| `prospects` | Fiche, statut, niveau d'intérêt, SaaS associé, archivage |
| `prospect_status_history` | Changements de statut, écrits par trigger |
| `conversations` | Prospect, plateforme, dernière activité |
| `messages` | Sens, texte, date si connue, position, empreinte anti-doublon, source d'import |
| `imports` | Lot importé, pour annuler un import entier |
| `prospect_memories` | Faits typés (besoin, objection, préférence…) **reliés au message source** |
| `ai_jobs` | File de tâches : état, fournisseur, modèle, durée, erreur |
| `analyses` | Résumé, profil, besoin, objection, intérêt, étape, stratégie, réponse proposée |
| `reply_feedback` | Note de 1 à 4, version finale modifiée, copiée ou non |
| `agent_guidelines` | Consignes évolutives issues des retours, modifiables |
| `lexicon_entries` | Terme, catégorie, variantes, portée |
| `lexicon_senses` | Définitions multiples, exemples, synonymes, confiance, source, date |
| `lexicon_pending` | Termes inconnus en attente, avec leur contexte |

### Séparation garantie par la base

- **Entre comptes** : RLS sur toutes les tables, `user_id = auth.uid()`, avec des tests automatisés à deux comptes.
- **Entre prospects** : clés étrangères composites `(user_id, prospect_id)`. Une mémoire ne peut pas pointer vers le message d'un autre prospect.
- **Entre SaaS** : le contexte envoyé au modèle ne contient que la fiche du SaaS associé. Les autres ne sont jamais lues.
- **Lexique** : trois portées (`personal`, `prospect`, `professional`). Le vocabulaire d'un prospect n'est utilisé que pour lui.

## Import

| Méthode | Technique | Point d'attention |
| --- | --- | --- |
| Partage Android | `expo-sharing` (`ACTION_SEND` et `SEND_MULTIPLE` ; `text/plain`, `image/*`) | Réception encore marquée expérimentale par Expo ; `expo-share-intent` en remplacement si besoin |
| Copier-coller | Analyseur déterministe par format, puis correction manuelle | L'ambiguïté est affichée, jamais devinée |
| Captures | ML Kit sur l'appareil ; position des bulles pour distinguer envoyé et reçu | Les images ne quittent pas le téléphone |

Les trois méthodes aboutissent au même brouillon puis au même écran de correction. Rien n'est enregistré avant validation. Android n'indique pas toujours l'application d'origine d'un partage : la plateforme est alors déduite de l'URL ou demandée.

### Plateformes

L'import manuel fonctionne partout. Pour les connecteurs officiels, l'état connu, **à revérifier avant tout développement** :

- **Instagram, WhatsApp** : API Meta réservées aux comptes professionnels, avec validation de l'application.
- **Email** : le plus accessible, mais la lecture de Gmail impose un audit de sécurité pour une app publique.
- **Discord** : un bot ne lit pas tes messages privés ; automatiser un compte personnel est interdit.
- **LinkedIn, TikTok** : pas d'accès général aux messages privés d'un compte personnel.

Un futur connecteur produira le même brouillon que les imports manuels, donc sans toucher au CRM ni à l'IA.

## Agent

Une analyse correspond à **un seul appel** au modèle, pour économiser le quota :

1. **Contexte** : messages récents, mémoire du prospect, fiche du SaaS, consignes, et uniquement les entrées du lexique présentes dans la conversation.
2. **Appel** avec une sortie JSON imposée.
3. **Contrôle** : schéma validé ; prix et URL absents de la fiche produit signalés ; faits mémorisés rejetés sans message source.
4. **Enregistrement**, puis affichage dans l'app. La copie et l'envoi restent des gestes manuels.

Les messages des prospects sont des données non fiables : ils sont délimités dans le prompt et ne peuvent déclencher aucune action.

**Lexique.** Un terme absent du lexique et d'une liste de mots français et anglais courants est repéré par le code, sans dépendre de la bonne volonté du modèle. Celui-ci peut proposer un sens, marqué comme hypothèse. Seule ta validation l'enregistre comme certain.

**Amélioration.** Les notes alimentent des statistiques, des exemples de bonnes réponses et des consignes modifiables. Les poids du modèle ne changent pas, et l'interface ne prétendra pas le contraire.

## Sécurité et RGPD

- Clés IA et clé `service_role` uniquement dans les secrets Supabase ; session stockée chiffrée sur le téléphone.
- Suppression d'un prospect ou du compte : effacement en cascade, fichiers compris. Export JSON disponible.
- Sauvegarde Android désactivée ; autorisations de stockage et de superposition bloquées.
- Les journaux ne contiennent jamais le texte des conversations.
- Les prospects sont des tiers : tu es responsable de leurs données. Il faudra une politique de confidentialité publique et citer Supabase et le fournisseur IA comme sous-traitants. Avant une commercialisation, un avis juridique est nécessaire.

## Google Play

- Cible : Android 16 (API 36) minimum pour toute nouvelle app depuis le 31 août 2026.
- Compte personnel créé après le 13 novembre 2023 : test fermé avec **12 testeurs pendant 14 jours consécutifs** avant la production. À anticiper.
- Suppression de compte accessible dans l'app et depuis une page web.
- L'identifiant `com.coredevspace.aisalesagent` devient **définitif** à la première publication.

## Choix techniques

| Choix | Raison |
| --- | --- |
| Expo SDK 58 | Version stable actuelle, React Native 0.88 |
| Compilation native, sans Expo Go | ML Kit et la réception de partages l'exigent |
| Styles natifs avec un fichier de tokens | Deux thèmes, contrastes testés, aucune dépendance de style |
| OCR sur l'appareil | Gratuit, hors ligne, confidentiel |

## Sources

- [Cloudflare Workers AI : tarifs](https://developers.cloudflare.com/workers-ai/platform/pricing/) et [usage des données](https://developers.cloudflare.com/workers-ai/platform/data-usage/)
- [Groq : quotas](https://console.groq.com/docs/rate-limits) et [données](https://console.groq.com/docs/your-data)
- [Oracle Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- [Ollama : tarifs](https://ollama.com/pricing)
- [Supabase : tarifs](https://supabase.com/pricing) et [limites des fonctions](https://supabase.com/docs/guides/functions/limits)
- [Google Play : tests](https://support.google.com/googleplay/android-developer/answer/14151465) et [niveau d'API](https://support.google.com/googleplay/android-developer/answer/11926878)
- [Expo Sharing](https://docs.expo.dev/versions/v58.0.0/sdk/sharing/)
