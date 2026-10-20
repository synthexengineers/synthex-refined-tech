import type { Config } from 'tailwindcss';

export interface RefinedTechTailwindPreset extends Partial<Config> {
  darkMode: 'class';
  theme: {
    extend: {
      colors: {
        charcoal: string;
        slateSurface: string;
        slateCard: string;
        slateBorder: string;
        pistachio: string;
        electric: string;
        snow: string;
        gold: string;
        muted: string;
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
