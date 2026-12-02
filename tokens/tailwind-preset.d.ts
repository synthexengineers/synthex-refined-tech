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
        canvasLight: string;
        'canvas-light': string;
        surfaceLight: string;
        'surface-light': string;
        surfaceLightMuted: string;
        'surface-light-muted': string;
        borderLight: string;
        'border-light': string;
        borderLightStrong: string;
        'border-light-strong': string;
        pistachio: string;
        'pistachio-hover': string;
        'pistachio-muted': string;
        'pistachio-tint': string;
        'pistachio-ink': string;
        snow: string;
        gold: string;
        muted: string;
        'muted-dark': string;
        mutedLight: string;
        'muted-light': string;
        textPure: string;
        textDark: string;
        inkLight: string;
        'ink-light': string;
        'status-success': string;
        'status-success-light': string;
        'status-warning': string;
        'status-warning-light': string;
        'status-danger': string;
        'status-danger-light': string;
        'status-info': string;
        'status-info-light': string;
      };
      fontFamily: {
        display: string[];
        sans: string[];
        mono: string[];
      };
      fontSize?: Record<string, [string, Record<string, string>]>;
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
      maxWidth?: Record<string, string>;
      minHeight?: Record<string, string>;
      maxHeight?: Record<string, string>;
      zIndex?: Record<string, string>;
      transitionProperty?: Record<string, string>;
      transitionDuration?: Record<string, string>;
      transitionTimingFunction?: Record<string, string>;
      content?: Record<string, string>;
      boxShadow: {
        subtle: string;
        elevated: string;
        glowPistachio: string;
        'card-light': string;
        'elevated-light': string;
      };
    };
  };
}

declare const preset: RefinedTechTailwindPreset;
export { preset };
export default preset;
