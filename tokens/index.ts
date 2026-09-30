/**
 * Synthex Refined Tech — Tokens Canónicos de Diseño
 * Derivado de brand/02-guidelines/tokens.json y vault/Arquitecturas/Synthex - Sistema de Diseño y Guía de Estilo Visual.md
 */

export const colors = {
  charcoal: '#111111',
  slateSurface: '#1E1E1E',
  slateCard: '#1E1E1E',
  slateBorder: '#2A2A2A',
  pistachio: '#E0F9B5',
  electric: '#CCF586',
  snow: '#F4FDE4',
  gold: '#D4AF37',
  muted: '#8E8E93',
  textPure: '#FFFFFF',
  textDark: '#111111',
} as const;

export const fonts = {
  display: "'Outfit', -apple-system, BlinkMacSystemFont, sans-serif",
  body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  sans: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  mono: "'JetBrains Mono', monospace",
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
  glowPistachio: '0 0 20px rgba(224, 249, 181, 0.15)',
  glowElectric: '0 0 25px rgba(204, 245, 134, 0.20)',
} as const;

export const borders = {
  thin: '1px solid #2A2A2A',
} as const;

export const tokens = {
  colors,
  fonts,
  radii,
  spacing,
  heights,
  shadows,
  borders,
} as const;

export type Colors = typeof colors;
export type Fonts = typeof fonts;
export type Radii = typeof radii;
export type Spacing = typeof spacing;
export type Heights = typeof heights;
export type Shadows = typeof shadows;
export type Borders = typeof borders;
export type Tokens = typeof tokens;

export default tokens;
