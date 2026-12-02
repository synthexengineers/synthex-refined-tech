import refinedTechPreset from './tokens/tailwind-preset.js';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [refinedTechPreset],
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      boxShadow: {
        'refined-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.4)',
        'refined-md': '0 4px 12px 0 rgba(0, 0, 0, 0.5)',
        'refined-glow': '0 0 15px -3px rgba(224, 249, 181, 0.25)',
      },
    },
  },
  plugins: [],
};
