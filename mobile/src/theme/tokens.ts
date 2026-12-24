export type ToneName = 'neutral' | 'info' | 'positive' | 'warning' | 'danger';

export type Tone = { fg: string; bg: string };

export type Palette = {
  background: string;
  surface: string;
  surfaceRaised: string;
  border: string;
  text: string;
  textMuted: string;
  /** Remplissage d'accent : boutons, barres. Toujours surmonté de `onAccent`. */
  accent: string;
  onAccent: string;
  /** Accent lisible en tant que texte ou icône sur le fond et les surfaces. */
  accentText: string;
  /** Fond teinté discret, ex. les messages envoyés. */
  accentSoft: string;
  tones: Record<ToneName, Tone>;
};

export const dark: Palette = {
  background: '#0B0D0C',
  surface: '#141716',
  surfaceRaised: '#1D211F',
  border: '#282E2B',
  text: '#F1F4F2',
  textMuted: '#9BA5A0',
  accent: '#C6F24E',
  onAccent: '#10140A',
  accentText: '#C6F24E',
  accentSoft: '#27310F',
  tones: {
    neutral: { fg: '#B4BEB9', bg: '#232826' },
    info: { fg: '#8CC0FF', bg: '#14263A' },
    positive: { fg: '#74E5A9', bg: '#10301F' },
    warning: { fg: '#F5C45E', bg: '#33270D' },
    danger: { fg: '#FF9A90', bg: '#3A1A17' },
  },
};

export const light: Palette = {
  background: '#F5F7F5',
  surface: '#FFFFFF',
  surfaceRaised: '#ECF0ED',
  border: '#DCE2DE',
  text: '#121614',
  textMuted: '#59635E',
  accent: '#C6F24E',
  onAccent: '#10140A',
  accentText: '#466500',
  accentSoft: '#E6F7BC',
  tones: {
    neutral: { fg: '#4B5550', bg: '#E8ECE9' },
    info: { fg: '#14549C', bg: '#E0EDFC' },
    positive: { fg: '#12633A', bg: '#DDF5E7' },
    warning: { fg: '#7A5200', bg: '#FCEFCF' },
    danger: { fg: '#A32A1E', bg: '#FDE5E2' },
  },
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 40 } as const;
export const radius = { sm: 10, md: 14, lg: 20, full: 999 } as const;

export const font = {
  regular: 'HankenGrotesk_400Regular',
  medium: 'HankenGrotesk_500Medium',
  semibold: 'HankenGrotesk_600SemiBold',
  bold: 'HankenGrotesk_700Bold',
} as const;

export const type = {
  display: { fontFamily: font.bold, fontSize: 30, lineHeight: 36, letterSpacing: -0.6 },
  title: { fontFamily: font.semibold, fontSize: 19, lineHeight: 25, letterSpacing: -0.2 },
  heading: { fontFamily: font.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: font.regular, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: font.medium, fontSize: 14, lineHeight: 19 },
  caption: { fontFamily: font.medium, fontSize: 12.5, lineHeight: 17 },
} as const;

/** Taille tactile minimale recommandée sur Android. */
export const touchTarget = 48;
