/**
 * Synthex Refined Tech — Preset oficial de Tailwind CSS
 * Uso:
 * - ESM / Astro: import refinedTechPreset from '@synthex/refined-tech/tailwind-preset'
 * - CJS: const refinedTechPreset = require('@synthex/refined-tech/tailwind-preset')
 */

export const preset = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        charcoal: '#111111',
        slateSurface: '#1A1A1A',
        slateCard: '#1E1E1E',
        slateBorder: '#2A2A2A',
        pistachio: '#E0F9B5',
        electric: '#CCF586',
        snow: '#F4FDE4',
        gold: '#D4AF37',
        muted: '#8E8E93',
      },
      fontFamily: {
        display: ['Outfit', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        squircle: '52px',
      },
      boxShadow: {
        subtle: '0 4px 14px rgba(0, 0, 0, 0.25)',
        glowPistachio: '0 0 20px rgba(224, 249, 181, 0.15)',
        glowElectric: '0 0 25px rgba(204, 245, 134, 0.20)',
      },
    },
  },
};

export default preset;
