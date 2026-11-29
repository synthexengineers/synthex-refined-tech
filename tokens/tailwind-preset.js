/**
 * Synthex Refined Tech — Preset oficial de Tailwind CSS
 * Uso:
 * - ESM / Astro: import refinedTechPreset from '@synthex-engineers/refined-tech/tailwind-preset'
 * - CJS: const refinedTechPreset = require('@synthex-engineers/refined-tech/tailwind-preset')
 */

export const preset = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        charcoal: '#111111',
        'charcoal-surface': '#161616',
        'charcoal-card': '#141414',
        slateSurface: '#1A1A1A',
        'slateSurface-card': '#1E1E1E',
        slateCard: '#1E1E1E',
        slateBorder: '#2A2A2A',
        'slateBorder-subtle': '#222222',
        'slateBorder-focus': '#E0F9B5',
        pistachio: '#E0F9B5',
        'pistachio-hover': '#CCF586',
        'pistachio-muted': 'rgba(224, 249, 181, 0.15)',
        electric: '#CCF586',
        snow: '#F4FDE4',
        gold: '#D4AF37',
        muted: '#8E8E93',
        'muted-dark': '#555555',
      },
      fontFamily: {
        display: ['Outfit', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        squircle: '52px',
        full: '9999px',
      },
      spacing: {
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
      },
      height: {
        input: '44px',
        'btn-primary': '44px',
        'btn-secondary': '36px',
        'btn-micro': '32px',
        topbar: '64px',
      },
      width: {
        sidebar: '256px',
      },
      maxHeight: {
        modal: '90vh',
        palette: '80vh',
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
