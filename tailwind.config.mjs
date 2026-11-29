/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pistachio: {
          DEFAULT: '#E0F9B5',
          hover: '#CCF586',
          muted: 'rgba(224, 249, 181, 0.15)',
        },
        charcoal: {
          DEFAULT: '#111111',
          surface: '#161616',
          card: '#141414',
        },
        slateSurface: {
          DEFAULT: '#1E1E1E',
          card: '#1A1A1A',
        },
        slateBorder: {
          DEFAULT: '#2A2A2A',
          subtle: '#222222',
          focus: '#E0F9B5',
        },
        muted: {
          DEFAULT: '#8E8E93',
          dark: '#555555',
        },
        snow: '#F4FDE4',
        electric: '#CCF586',
        gold: '#D4AF37',
        slateCard: '#1E1E1E',
      },
      maxHeight: {
        modal: '90vh',
        palette: '80vh',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'refined-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.4)',
        'refined-md': '0 4px 12px 0 rgba(0, 0, 0, 0.5)',
        'refined-glow': '0 0 15px -3px rgba(224, 249, 181, 0.25)',
      },
    },
  },
  plugins: [],
};
