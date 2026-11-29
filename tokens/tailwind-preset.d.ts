import type { Config } from 'tailwindcss';

export interface RefinedTechTailwindPreset extends Partial<Config> {
  darkMode: 'class';
  theme: {
    extend: {
      colors: {
        charcoal: string;
        'charcoal-surface': string;
        'charcoal-card': string;
        slateSurface: string;
        'slateSurface-card': string;
        slateCard: string;
        slateBorder: string;
        'slateBorder-subtle': string;
        'slateBorder-focus': string;
        pistachio: string;
        'pistachio-hover': string;
        'pistachio-muted': string;
        electric: string;
        snow: string;
        gold: string;
        muted: string;
        'muted-dark': string;
      };
      fontFamily: {
        display: string[];
        sans: string[];
        mono: string[];
      };
      borderRadius: {
        sm: string;
        md: string;
        lg: string;
        xl: string;
        '2xl': string;
        squircle: string;
        full: string;
      };
      spacing?: Record<string, string>;
      height?: Record<string, string>;
      width?: Record<string, string>;
      maxHeight?: Record<string, string>;
      boxShadow: {
        subtle: string;
        glowPistachio: string;
        glowElectric: string;
      };
    };
  };
}

declare const preset: RefinedTechTailwindPreset;
export { preset };
export default preset;
