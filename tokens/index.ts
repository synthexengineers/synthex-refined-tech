/**
 * Synthex Refined Tech v2.0.0 — Tokens Canónicos de Diseño (Dual Editorial)
 * Derivado de brand/02-guidelines/tokens.json
 */

export const colors = {
  // Superficies y bordes Dark Editorial
  charcoal: '#111111',
  charcoalSurface: '#161616',
  charcoalCard: '#141414',
  slateSurface: '#1E1E1E',
  slateSurfaceCard: '#1A1A1A',
  slateCard: '#1E1E1E',
  slateBorder: '#2A2A2A',
  slateBorderSubtle: '#222222',
  slateBorderFocus: '#E0F9B5',

  // Superficies y bordes Light Editorial
  canvasLight: '#F7F8F5',
  surfaceLight: '#FFFFFF',
  surfaceLightMuted: '#F0F2EC',
  borderLight: '#E4E7DF',
  borderLightStrong: '#C8CEC0',

  // Acentos de marca (sin tonos neón)
  pistachio: '#E0F9B5',
  pistachioHover: '#D2F29D',
  pistachioMuted: 'rgba(224, 249, 181, 0.15)',
  pistachioTint: '#EEFBD7',
  pistachioInk: '#2D4A0A',
  snow: '#F4FDE4',
  gold: '#D4AF37',

  // Tipografía e ink (Dark y Light)
  muted: '#8E8E93',
  mutedDark: '#85858A',
  mutedLight: '#4B5563',
  textPure: '#FFFFFF',
  textDark: '#111111',
  inkLight: '#111111',

  // Estados semánticos (WCAG AA en ambos modos)
  statusSuccess: '#86EFAC',
  statusSuccessLight: '#166534',
  statusSuccessBg: 'rgba(134, 239, 172, 0.12)',
  statusWarning: '#FCD34D',
  statusWarningLight: '#92400E',
  statusWarningBg: 'rgba(252, 211, 77, 0.12)',
  statusDanger: '#FDA4AF',
  statusDangerLight: '#9F1239',
  statusDangerBg: 'rgba(253, 164, 175, 0.12)',
  statusInfo: '#93C5FD',
  statusInfoLight: '#1E40AF',
  statusInfoBg: 'rgba(147, 197, 253, 0.12)',
} as const;

export const fonts = {
  display: "'Outfit', -apple-system, BlinkMacSystemFont, sans-serif",
  body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  sans: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const fontSizes = {
  xs: '12px',
  sm: '14px',
  base: '16px',
  lg: '18px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '30px',
  '4xl': '36px',
  displaySm: '44px',
  displayMd: '56px',
  displayLg: '72px',
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const;

export const lineHeights = {
  tight: '1.1',
  snug: '1.25',
  normal: '1.5',
  relaxed: '1.65',
} as const;

export const letterSpacing = {
  tighter: '-0.03em',
  tight: '-0.015em',
  normal: '0em',
  wide: '0.04em',
  wider: '0.08em',
} as const;

export const radii = {
  sm: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
  squircle: '52px',
  full: '9999px',
} as const;

export const spacing = {
  '0.5': '2px',
  '1': '4px',
  '1.5': '6px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '20px',
  '6': '24px',
  '8': '32px',
  '10': '40px',
  '12': '48px',
  '16': '64px',
} as const;

export const heights = {
  input: '44px',
  btnPrimary: '44px',
  btnSecondary: '36px',
  btnMicro: '32px',
  topbar: '64px',
  sidebarWidth: '256px',
} as const;

export const shadows = {
  subtle: '0 4px 14px rgba(0, 0, 0, 0.25)',
  elevated: '0 16px 40px rgba(0, 0, 0, 0.40)',
  glowPistachio: '0 0 20px rgba(224, 249, 181, 0.15)',
  cardLight: '0 2px 12px rgba(17, 17, 17, 0.06)',
  elevatedLight: '0 12px 32px rgba(17, 17, 17, 0.10)',
} as const;

export const borders = {
  thin: '1px solid #2A2A2A',
  light: '1px solid #E4E7DF',
} as const;

export const widths = {
  sidebar: '256px',
  preloader: '420px',
} as const;

export const maxWidths = {
  preloader: '420px',
  preloaderSm: '360px',
  preloaderCompact: '340px',
} as const;

export const minHeights = {
  canvas: '140px',
} as const;

export const zIndex = {
  tooltip: '100',
  preloader: '9999',
} as const;

export const transitions = {
  width: 'width',
  surface: 'color, background-color, border-color, box-shadow',
  layout: 'transform, opacity, width',
} as const;

export const motion = {
  durationFast: '150ms',
  durationBase: '220ms',
  durationSlow: '380ms',
  durationCinematic: '650ms',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
  easeInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  easeElastic: 'elastic.out(1, 0.5)',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1440px',
} as const;

export const tokens = {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacing,
  radii,
  spacing,
  heights,
  widths,
  maxWidths,
  minHeights,
  zIndex,
  transitions,
  shadows,
  borders,
  motion,
  breakpoints,
} as const;

export type Colors = typeof colors;
export type Fonts = typeof fonts;
export type FontSizes = typeof fontSizes;
export type FontWeights = typeof fontWeights;
export type LineHeights = typeof lineHeights;
export type LetterSpacing = typeof letterSpacing;
export type Radii = typeof radii;
export type Spacing = typeof spacing;
export type Heights = typeof heights;
export type Widths = typeof widths;
export type MaxWidths = typeof maxWidths;
export type MinHeights = typeof minHeights;
export type ZIndex = typeof zIndex;
export type Transitions = typeof transitions;
export type Shadows = typeof shadows;
export type Borders = typeof borders;
export type Motion = typeof motion;
export type Breakpoints = typeof breakpoints;
export type Tokens = typeof tokens;

export default tokens;
