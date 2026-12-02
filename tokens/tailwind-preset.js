/**
 * Synthex Refined Tech v2.0.0 — Preset oficial de Tailwind CSS (Dual Editorial)
 * Uso:
 * - ESM / Astro: import refinedTechPreset from '@synthex-engineers/refined-tech/tailwind-preset'
 * - CJS: const refinedTechPreset = require('@synthex-engineers/refined-tech/tailwind-preset')
 */

export const preset = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark Editorial
        charcoal: '#111111',
        'charcoal-surface': '#161616',
        'charcoal-card': '#141414',
        slateSurface: '#1E1E1E',
        'slateSurface-card': '#1A1A1A',
        slateCard: '#1E1E1E',
        slateBorder: '#2A2A2A',
        'slateBorder-subtle': '#222222',
        'slateBorder-focus': '#E0F9B5',

        // Light Editorial
        canvasLight: '#F7F8F5',
        'canvas-light': '#F7F8F5',
        surfaceLight: '#FFFFFF',
        'surface-light': '#FFFFFF',
        surfaceLightMuted: '#F0F2EC',
        'surface-light-muted': '#F0F2EC',
        borderLight: '#E4E7DF',
        'border-light': '#E4E7DF',
        borderLightStrong: '#C8CEC0',
        'border-light-strong': '#C8CEC0',

        // Brand Accents
        pistachio: '#E0F9B5',
        'pistachio-hover': '#D2F29D',
        'pistachio-muted': 'rgba(224, 249, 181, 0.15)',
        'pistachio-tint': '#EEFBD7',
        'pistachio-ink': '#2D4A0A',
        snow: '#F4FDE4',
        gold: '#D4AF37',

        // Tipografía e ink
        muted: '#8E8E93',
        'muted-dark': '#85858A',
        mutedLight: '#4B5563',
        'muted-light': '#4B5563',
        textPure: '#FFFFFF',
        textDark: '#111111',
        inkLight: '#111111',
        'ink-light': '#111111',

        // Estados Semánticos
        'status-success': '#86EFAC',
        'status-success-light': '#166534',
        'status-warning': '#FCD34D',
        'status-warning-light': '#92400E',
        'status-danger': '#FDA4AF',
        'status-danger-light': '#9F1239',
        'status-info': '#93C5FD',
        'status-info-light': '#1E40AF',
      },
      fontFamily: {
        display: ['Outfit', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-sm': ['44px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['56px', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        'display-lg': ['72px', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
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
        preloader: '420px',
      },
      maxWidth: {
        preloader: '420px',
        'preloader-sm': '360px',
        'preloader-compact': '340px',
      },
      minHeight: {
        canvas: '140px',
      },
      maxHeight: {
        modal: '90vh',
        palette: '80vh',
      },
      zIndex: {
        tooltip: '100',
        preloader: '9999',
      },
      transitionProperty: {
        width: 'width',
        surface: 'color, background-color, border-color, box-shadow',
        layout: 'transform, opacity, width',
      },
      transitionDuration: {
        fast: '150ms',
        base: '220ms',
        slow: '380ms',
        cinematic: '650ms',
      },
      transitionTimingFunction: {
        'synthex-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'synthex-in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      content: {
        empty: '""',
      },
      boxShadow: {
        subtle: '0 4px 14px rgba(0, 0, 0, 0.25)',
        elevated: '0 16px 40px rgba(0, 0, 0, 0.40)',
        glowPistachio: '0 0 20px rgba(224, 249, 181, 0.15)',
        'card-light': '0 2px 12px rgba(17, 17, 17, 0.06)',
        'elevated-light': '0 12px 32px rgba(17, 17, 17, 0.10)',
      },
    },
  },
};

export default preset;
