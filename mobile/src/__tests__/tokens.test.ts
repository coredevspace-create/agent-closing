import { dark, light, type Palette } from '@/theme/tokens';

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const pairs = (p: Palette): [string, string, string][] => [
  ...(['background', 'surface', 'surfaceRaised'] as const).flatMap(
    (bg) =>
      (['text', 'textMuted', 'accentText'] as const).map((fg) => [`${fg} / ${bg}`, p[fg], p[bg]]) as [
        string,
        string,
        string,
      ][],
  ),
  ['text / accentSoft', p.text, p.accentSoft],
  ['textMuted / accentSoft', p.textMuted, p.accentSoft],
  ['onAccent / accent', p.onAccent, p.accent],
  ...Object.entries(p.tones).map(([name, t]) => [`tone ${name}`, t.fg, t.bg] as [string, string, string]),
];

describe.each([
  ['sombre', dark],
  ['clair', light],
])('contraste du thème %s (WCAG AA)', (_, palette) => {
  it.each(pairs(palette))('%s', (_name, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
