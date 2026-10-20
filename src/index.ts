/**
 * @synthex-engineers/refined-tech — Punto de entrada canónico de la librería oficial
 * Tokens de diseño y registro de arquitectura multi-framework.
 * 
 * Para componentes específicos de framework, utiliza sus sub-rutas dedicadas:
 * - Angular:  import { ComponentName } from '@synthex-engineers/refined-tech/angular';
 * - React:    import { ComponentName } from '@synthex-engineers/refined-tech/react';
 * - Astro:    import { ComponentName } from '@synthex-engineers/refined-tech/astro';
 * - Tokens:   import { colors, tokens } from '@synthex-engineers/refined-tech/tokens';
 * - Tailwind: import preset from '@synthex-engineers/refined-tech/tailwind-preset';
 * - CSS:      import '@synthex-engineers/refined-tech/css';
 */

export * from '../tokens/index';
export { default as tokens } from '../tokens/index';

import componentsRegistry from '../registry/components.json';
export const registry = componentsRegistry;
