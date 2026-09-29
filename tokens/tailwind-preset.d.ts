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
        squircle: string;
      };
      boxShadow: {
        subtle: string;
        glowPistachio: string;
        glowElectric: string;
      };
    };
  };
}

declare const preset: RefinedTechTailwindPreset;
export default preset;
export = preset;
