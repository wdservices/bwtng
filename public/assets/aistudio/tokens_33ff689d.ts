/**
 * Design tokens — exact sRGB conversions of the web app's oklch values in src/styles.css.
 * Keeping these identical is what makes the native app a visual twin of the web version.
 */

export const colors = {
  background: '#f8fbf9',
  foreground: '#0d1f16',
  card: '#ffffff',
  cardForeground: '#0d1f16',
  popover: '#fffdfa',
  primary: '#0c4f33',
  primaryForeground: '#fbf8f1',
  secondary: '#eee8d6',
  secondaryForeground: '#143525',
  muted: '#edf1ef',
  mutedForeground: '#5a675c',
  accent: '#e8aa4e',
  accentForeground: '#301d0d',
  destructive: '#d02d27',
  destructiveForeground: '#fbf8f1',
  success: '#2c965d',
  warning: '#e48e26',
  border: '#dde3df',
  input: '#d6dcd9',
  photoForeground: '#ffffff',
  /** 80% opacity of oklch(0.18 0.02 160) — photo shade gradient bottom */
  photoShade: 'rgba(10, 20, 15, 0.8)',
  transparent: 'transparent',
} as const;

/** --gradient-hero stops */
export const heroGradient = ['#004429', '#286037', '#86700a'] as const;

/** CATEGORY_COLORS from web budget-overview.tsx */
export const categoryColors = [
  '#2a5c43',
  '#c98a2c',
  '#4f9b73',
  '#c46843',
  '#4b6b94',
  '#a64452',
  '#0d9488',
  '#b45309',
  '#6b7280',
  '#7c3aed',
] as const;

/** --radius: 0.5rem */
export const radius = {
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  '2xl': 16,
  '3xl': 24,
  pill: 999,
} as const;

/** Manrope static font family names (bundled in android assets + iOS resources). */
export const fonts = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semibold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
} as const;

/** Type scale (Tailwind text-* equivalents, web px == RN dp here). */
export const type = {
  xs: 12,
  '11': 11,
  '10': 10,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
} as const;

/** Bottom tab bar: web is icon 20 + label 11px + py-2.5 (10) + safe-area. */
export const tabBarHeight = 50;
