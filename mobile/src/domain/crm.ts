import type { ToneName } from '@/theme/tokens';

/**
 * Vocabulaire métier partagé. Les identifiants sont ceux de la base de données :
 * ne pas les renommer sans migration. Les libellés sont libres.
 */
export const prospectStatuses = {
  new: { label: 'Nouveau prospect', tone: 'neutral' },
  contacted: { label: 'Premier contact effectué', tone: 'info' },
  in_discussion: { label: 'En discussion', tone: 'info' },
  interested: { label: 'Intéressé', tone: 'positive' },
  demo_to_offer: { label: 'Démonstration à proposer', tone: 'positive' },
  negotiating: { label: 'En négociation', tone: 'warning' },
  customer: { label: 'Client', tone: 'positive' },
  lost: { label: 'Refus', tone: 'danger' },
  no_reply: { label: 'Sans réponse', tone: 'neutral' },
  to_follow_up: { label: 'À relancer', tone: 'warning' },
} as const satisfies Record<string, { label: string; tone: ToneName }>;

export type ProspectStatus = keyof typeof prospectStatuses;

export const platforms = {
  tiktok: 'TikTok',
  instagram: 'Instagram',
  email: 'Email',
  discord: 'Discord',
  whatsapp: 'WhatsApp',
  linkedin: 'LinkedIn',
  other: 'Autre',
} as const;

export type Platform = keyof typeof platforms;

export function initials(name: string): string {
  const words = name.replace(/[@_.\-]+/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  const picked = words.length === 1 ? [words[0]] : [words[0], words[words.length - 1]];
  return picked.map((word) => Array.from(word)[0].toUpperCase()).join('');
}
