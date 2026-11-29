/**
 * Synthex Refined Tech — Motor de Empaquetado y Distribución Oficial
 *
 * Misión:
 * 1. Ejecutar sync-components.js para sincronizar componentes y metadatos.
 * 2. Compilar TypeScript, React y Angular con tsup generando ESM, CJS y declaraciones .d.ts.
 * 3. Empaquetar componentes Astro en dist/astro/ con barril index.js y tipados .d.ts.
 * 4. Copiar tokens CSS, preset de Tailwind y catálogo registry/components.json a dist/.
 * 5. Validar la integridad de todos los puntos de entrada exportados.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { syncComponents } from './sync-components.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

console.log('[SRT Build] 1. Sincronizando componentes...');
syncComponents();

console.log('[SRT Build] 2. Limpiando y preparando directorio dist/...');
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });

console.log('[SRT Build] 3. Compilando TypeScript y React con tsup...');
const localNodeModules = path.join(rootDir, 'node_modules');
const existingNodePath = process.env.NODE_PATH || '';
const combinedNodePath = existingNodePath
  ? `${localNodeModules}${path.delimiter}${existingNodePath}`
  : localNodeModules;

execSync('npx tsup', {
  cwd: rootDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_PATH: combinedNodePath,
  },
});

console.log('[SRT Build] 3b. Compilando Angular Standalone (Ivy parcial) con ngc...');
execSync('npx ngc -p tsconfig.angular.json', {
  cwd: rootDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_PATH: combinedNodePath,
  },
});

const distAngularDir = path.join(distDir, 'angular');
fs.writeFileSync(
  path.join(distAngularDir, 'index.js'),
  "export * from './angular/index.js';\n",
  'utf8',
);
fs.writeFileSync(
  path.join(distAngularDir, 'index.d.ts'),
  "export * from './angular/index';\n",
  'utf8',
);

console.log('[SRT Build] 4. Empaquetando componentes Astro...');
const distAstroDir = path.join(distDir, 'astro');
const distAstroComponentsDir = path.join(distAstroDir, 'components');
fs.mkdirSync(distAstroComponentsDir, { recursive: true });

const libraryDir = path.join(rootDir, 'src', 'components', 'library');
const astroEntries = [
  { slug: 'button-outline', file: 'ButtonOutline.astro', name: 'ButtonOutline' },
  { slug: 'button-primary', file: 'ButtonPrimary.astro', name: 'ButtonPrimary' },
  { slug: 'button-secondary', file: 'ButtonSecondary.astro', name: 'ButtonSecondary' },
  { slug: 'client-trust-card', file: 'ClientTrustCard.astro', name: 'ClientTrustCard' },
  { slug: 'gsap-footer-bounce', file: 'FooterBounceCurve.astro', name: 'FooterBounceCurve' },
  { slug: 'gsap-preloader', file: 'Preloader.astro', name: 'Preloader' },
  { slug: 'help-tooltip', file: 'HelpTooltip.astro', name: 'HelpTooltip' },
  { slug: 'language-selector-pill', file: 'LanguageSelectorPill.astro', name: 'LanguageSelectorPill' },
  { slug: 'process-step-card', file: 'ProcessStepCard.astro', name: 'ProcessStepCard' },
  { slug: 'solution-bento-card', file: 'SolutionBentoCard.astro', name: 'SolutionBentoCard' },
  { slug: 'wavy-underline-heading', file: 'WavyUnderlineHeading.astro', name: 'WavyUnderlineHeading' },
];

for (const entry of astroEntries) {
  const srcFile = path.join(libraryDir, entry.slug, 'astro', entry.file);
  const destFile = path.join(distAstroComponentsDir, entry.file);
  if (fs.existsSync(srcFile)) {
    fs.copyFileSync(srcFile, destFile);
  } else {
    console.warn(`[SRT Build] Aviso: Archivo no encontrado ${srcFile}`);
  }
}

// Generar dist/astro/index.js
const astroIndexJs = astroEntries
  .map((e) => `export { default as ${e.name} } from './components/${e.file}';`)
  .join('\n');
fs.writeFileSync(path.join(distAstroDir, 'index.js'), astroIndexJs + '\n', 'utf8');

// Generar dist/astro/index.d.ts
const astroIndexDts = astroEntries
  .map((e) => `export const ${e.name}: any;`)
  .join('\n');
fs.writeFileSync(path.join(distAstroDir, 'index.d.ts'), astroIndexDts + '\n', 'utf8');

console.log('[SRT Build] 5. Copiando tokens, preset de Tailwind y Registry...');
const distTokensDir = path.join(distDir, 'tokens');
fs.mkdirSync(distTokensDir, { recursive: true });

fs.copyFileSync(
  path.join(rootDir, 'tokens', 'refined-tech.css'),
  path.join(distTokensDir, 'refined-tech.css')
);
fs.copyFileSync(
  path.join(rootDir, 'tokens', 'tailwind-preset.js'),
  path.join(distTokensDir, 'tailwind-preset.js')
);
fs.copyFileSync(
  path.join(rootDir, 'tokens', 'tailwind-preset.d.ts'),
  path.join(distTokensDir, 'tailwind-preset.d.ts')
);

const distRegistryDir = path.join(distDir, 'registry');
fs.mkdirSync(distRegistryDir, { recursive: true });
fs.copyFileSync(
  path.join(rootDir, 'registry', 'components.json'),
  path.join(distRegistryDir, 'components.json')
);

console.log('[SRT Build] 6. Verificando artefactos de distribución...');
const requiredFiles = [
  path.join(distDir, 'index.js'),
  path.join(distDir, 'index.d.ts'),
  path.join(distDir, 'tokens', 'index.js'),
  path.join(distDir, 'tokens', 'index.d.ts'),
  path.join(distDir, 'tokens', 'refined-tech.css'),
  path.join(distDir, 'tokens', 'tailwind-preset.js'),
  path.join(distDir, 'tokens', 'tailwind-preset.d.ts'),
  path.join(distDir, 'react', 'index.js'),
  path.join(distDir, 'react', 'index.d.ts'),
  path.join(distDir, 'angular', 'index.js'),
  path.join(distDir, 'angular', 'index.d.ts'),
  path.join(distDir, 'angular', 'angular', 'index.js'),
  path.join(distDir, 'angular', 'angular', 'index.d.ts'),
  path.join(distDir, 'astro', 'index.js'),
  path.join(distDir, 'astro', 'index.d.ts'),
  path.join(distDir, 'registry', 'components.json'),
];

for (const req of requiredFiles) {
  if (!fs.existsSync(req)) {
    throw new Error(`[SRT Build] Error: Falta artefacto requerido en dist: ${req}`);
  }
}

const sampleNgJs = path.join(distDir, 'angular', 'badge-status', 'angular', 'badge-status.component.js');
const sampleNgDts = path.join(distDir, 'angular', 'badge-status', 'angular', 'badge-status.component.d.ts');
if (!fs.existsSync(sampleNgJs) || !fs.readFileSync(sampleNgJs, 'utf8').includes('ɵɵngDeclareComponent')) {
  throw new Error(`[SRT Build] Error: Falta metadata Ivy parcial (ɵɵngDeclareComponent) en ${sampleNgJs}`);
}
if (!fs.existsSync(sampleNgDts) || !fs.readFileSync(sampleNgDts, 'utf8').includes('ɵcmp')) {
  throw new Error(`[SRT Build] Error: Falta declaración Ivy (ɵcmp) en ${sampleNgDts}`);
}

console.log('[SRT Build] ¡Compilación y empaquetado de @synthex-engineers/refined-tech completado con éxito!');
