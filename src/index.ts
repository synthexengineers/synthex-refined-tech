/**
 * @synthex/refined-tech — Punto de entrada canónico de la librería oficial
 * Tokens de diseño y registro de arquitectura multi-framework.
 * 
 * Para componentes específicos de framework, utiliza sus sub-rutas dedicadas:
 * - Angular:  import { ComponentName } from '@synthex/refined-tech/angular';
 * - React:    import { ComponentName } from '@synthex/refined-tech/react';
 * - Tokens:   import { colors, tokens } from '@synthex/refined-tech/tokens';
 * - Tailwind: import preset from '@synthex/refined-tech/tailwind-preset';
 * - CSS:      import '@synthex/refined-tech/css';
 */

export * from '../tokens/index';
export { default as tokens } from '../tokens/index';

import componentsRegistry from '../registry/components.json';
export const registry = componentsRegistry;
