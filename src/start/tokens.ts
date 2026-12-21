export const palette = {
  white: '#ffffff',
  black: '#000000',
  grey50: '#f9fafb',
  grey100: '#f2f4f6',
  grey200: '#e5e8eb',
  grey300: '#d1d6db',
  grey400: '#b0b8c1',
  grey500: '#8b95a1',
  grey600: '#6b7684',
  grey700: '#4e5968',
  grey800: '#333d4b',
  grey900: '#191f28',
  blue50: '#e8f3ff',
  blue100: '#c9e2ff',
  blue200: '#90c2ff',
  blue300: '#64a8ff',
  blue400: '#4593fc',
  blue500: '#3182f6',
  blue600: '#2272eb',
  blue700: '#1b64da',
  blue800: '#1957c2',
  blue900: '#194aa6',
  red500: '#f04452',
  green500: '#03b26c',
} as const;

const light = {
  page: palette.grey100,
  card: palette.white,
  inset: palette.grey50,
  fill: palette.grey100,
  hairline: palette.grey200,
  text1: palette.grey900,
  text2: palette.grey600,
  text3: palette.grey500,
  textOff: palette.grey400,
  accent: palette.blue500,
  accentPress: palette.blue600,
  accentSoft: palette.blue50,
  accentInk: palette.blue700,
  accentLine: palette.blue200,
  danger: palette.red500,
  chipOn: palette.grey700,
  toast: palette.grey800,
  muted: palette.grey200,
  control: palette.grey300,
  onAccent: palette.white,
  divider: palette.grey100,
  scrim: 'rgba(0, 0, 0, 0.4)',
  kakao: '#fee500',
  onKakao: '#262200',
  apple: palette.black,
  onApple: palette.white,
  google: palette.white,
  onGoogle: '#1f1f1f',
} as const;

export type ThemeColors = { [K in keyof typeof light]: string };

const dark: ThemeColors = {
  page: '#101317',
  card: '#1b1f25',
  inset: '#23282f',
  fill: '#2a3038',
  hairline: '#313842',
  text1: '#eef1f4',
  text2: '#a7b0bc',
  text3: '#87919e',
  textOff: '#59626e',
  accent: palette.blue400,
  accentPress: palette.blue500,
  accentSoft: '#19283d',
  accentInk: palette.blue200,
  accentLine: palette.blue700,
  danger: palette.red500,
  chipOn: '#3a424d',
  toast: '#3f4854',
  muted: '#313842',
  control: '#434b56',
  onAccent: palette.white,
  divider: '#262b33',
  scrim: 'rgba(0, 0, 0, 0.55)',
  kakao: '#fee500',
  onKakao: '#262200',
  apple: palette.black,
  onApple: palette.white,
  google: palette.white,
  onGoogle: '#1f1f1f',
};

export const Colors = { light, dark } as const;
export type ColorScheme = keyof typeof Colors;

export function colorTokenName(key: string): string {
  return key.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase();
}

function toChannels(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export const classColorKeys = (Object.keys(light) as (keyof ThemeColors)[]).filter(
  (k) => k !== 'scrim',
);

export function colorVars(scheme: ColorScheme): Record<string, string> {
  const out: Record<string, string> = {};
  for (const k of classColorKeys)
    out[`--color-${colorTokenName(k)}`] = toChannels(Colors[scheme][k]);
  return out;
}

export const radius = {
  chip: 9999,
  tag: 6,
  inset: 12,
  cta: 14,
  tile: 18,
  card: 20,
  sheet: 24,
} as const;

export const fonts = {
  normal: 'SUIT-Medium',
  medium: 'SUIT-SemiBold',
  semibold: 'SUIT-Bold',
  bold: 'SUIT-ExtraBold',
  extrabold: 'SUIT-Heavy',
} as const;

export type FontWeightName = keyof typeof fonts;
export type TypeVariant = 'display' | 'title' | 'head' | 'body' | 'sub' | 'meta' | 'tiny';

const typeExtras: Record<TypeVariant, { em: number; weight?: FontWeightName }> = {
  display: { em: -0.025, weight: 'extrabold' },
  title: { em: -0.02, weight: 'bold' },
  head: { em: -0.01, weight: 'bold' },
  body: { em: -0.015 },
  sub: { em: -0.015 },
  meta: { em: -0.015 },
  tiny: { em: -0.015 },
};

export const typeScales = {
  md: {
    display: { fontSize: 26, lineHeight: 35 },
    title: { fontSize: 20, lineHeight: 29 },
    head: { fontSize: 17, lineHeight: 25.5 },
    body: { fontSize: 15, lineHeight: 22.5 },
    sub: { fontSize: 13, lineHeight: 19.5 },
    meta: { fontSize: 12, lineHeight: 18 },
    tiny: { fontSize: 11, lineHeight: 16.5 },
  },
  lg: {
    display: { fontSize: 29, lineHeight: 39 },
    title: { fontSize: 22, lineHeight: 31 },
    head: { fontSize: 19, lineHeight: 28 },
    body: { fontSize: 17, lineHeight: 25.5 },
    sub: { fontSize: 15, lineHeight: 22 },
    meta: { fontSize: 13, lineHeight: 19.5 },
    tiny: { fontSize: 12, lineHeight: 18 },
  },
  xl: {
    display: { fontSize: 32, lineHeight: 42 },
    title: { fontSize: 25, lineHeight: 35 },
    head: { fontSize: 21, lineHeight: 30 },
    body: { fontSize: 19, lineHeight: 28.5 },
    sub: { fontSize: 16, lineHeight: 24 },
    meta: { fontSize: 14, lineHeight: 21 },
    tiny: { fontSize: 13, lineHeight: 19.5 },
  },
} as const;

export type FontScale = keyof typeof typeScales;

export type TypeStyle = {
  fontSize: number;
  lineHeight: string;
  letterSpacing: string;
  fontFamily: string;
};

export function typeStyle(variant: TypeVariant, scale: FontScale = 'md'): TypeStyle {
  const { fontSize, lineHeight } = typeScales[scale][variant];
  const { em, weight } = typeExtras[variant];
  return {
    fontSize,
    lineHeight: `${lineHeight}px`,
    letterSpacing: `${Math.round(fontSize * em * 100) / 100}px`,
    fontFamily: fonts[weight ?? 'normal'],
  };
}
