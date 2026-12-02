/**
 * Synthex Refined Tech — Motor de Sincronización Automática de Componentes
 *
 * Misión:
 * 1. Inspeccionar todas las carpetas en src/components/library/
 * 2. Detectar implementaciones existentes (angular/, react/, html/)
 * 3. Actualizar meta.json de cada componente y sincronizar registry/components.json
 * 4. Regenerar automáticamente los barriles de exportación:
 *    - src/components/library/angular/index.ts
 *    - src/components/library/react/index.ts
 * 5. Soporte para modo vigilante (--watch) con recarga reactiva instantánea.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const libraryDir = path.join(rootDir, 'src', 'components', 'library');
const registryFile = path.join(rootDir, 'registry', 'components.json');
const angularBarrelFile = path.join(libraryDir, 'angular', 'index.ts');
const reactBarrelFile = path.join(libraryDir, 'react', 'index.ts');
const astroBarrelFile = path.join(libraryDir, 'astro', 'index.ts');

export function syncComponents() {
  if (!fs.existsSync(libraryDir)) {
    console.error(`[SRT Sync] Error: Directorio no encontrado: ${libraryDir}`);
    return;
  }

  const entries = fs.readdirSync(libraryDir, { withFileTypes: true });
  const componentDirs = entries
    .filter((e) => e.isDirectory() && e.name !== 'angular' && e.name !== 'react' && e.name !== 'astro' && !e.name.startsWith('.'))
    .map((e) => e.name)
    .sort();

  const components = [];
  const angularExports = [];
  const reactExports = [];
  const astroExports = [];

  for (const slug of componentDirs) {
    const compDir = path.join(libraryDir, slug);
    const metaFile = path.join(compDir, 'meta.json');

    let meta = {};
    if (fs.existsSync(metaFile)) {
      try {
        meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
      } catch (err) {
        console.warn(`[SRT Sync] Aviso: No se pudo parsear ${metaFile}`, err);
      }
    }

    if (!meta.slug) meta.slug = slug;
    if (!meta.frameworks) meta.frameworks = {};

    // 1. Detección Angular
    const angularDir = path.join(compDir, 'angular');
    if (fs.existsSync(angularDir)) {
      const tsFiles = fs.readdirSync(angularDir).filter((f) => f.endsWith('.component.ts'));
      if (tsFiles.length > 0) {
        const tsFile = tsFiles[0];
        const content = fs.readFileSync(path.join(angularDir, tsFile), 'utf8');
        const classMatch = content.match(/export\s+class\s+([A-Za-z0-9_]+)/);
        const selectorMatch = content.match(/selector:\s*['"]([^'"]+)['"]/);

        const className = classMatch ? classMatch[1] : '';
        const selector = selectorMatch ? selectorMatch[1] : `st-${slug}`;

        if (!meta.frameworks.angular) meta.frameworks.angular = {};
        meta.frameworks.angular.available = true;
        meta.frameworks.angular.selector = selector;
        meta.frameworks.angular.import = `import { ${className} } from '@synthex-engineers/refined-tech/angular';`;
        if (!meta.frameworks.angular.snippet) {
          meta.frameworks.angular.snippet = `<${selector}></${selector}>`;
        }

        angularExports.push({
          slug,
          file: tsFile.replace(/\.ts$/, ''),
          className,
        });
      }
    }

    // 2. Detección React
    const reactDir = path.join(compDir, 'react');
    if (fs.existsSync(reactDir)) {
      const tsxFiles = fs.readdirSync(reactDir).filter((f) => f.endsWith('.tsx'));
      if (tsxFiles.length > 0) {
        const tsxFile = tsxFiles[0];
        const content = fs.readFileSync(path.join(reactDir, tsxFile), 'utf8');
        const compMatch = content.match(/export\s+(?:const|class|function)\s+([A-Za-z0-9_]+)/);
        const compName = compMatch ? compMatch[1] : '';

        if (!meta.frameworks.react) meta.frameworks.react = {};
        meta.frameworks.react.available = true;
        meta.frameworks.react.component = compName;
        meta.frameworks.react.import = `import { ${compName} } from '@synthex-engineers/refined-tech/react';`;
        if (!meta.frameworks.react.snippet) {
          meta.frameworks.react.snippet = `<${compName} />`;
        }

        reactExports.push({
          slug,
          file: tsxFile.replace(/\.tsx$/, ''),
          compName,
        });
      }
    }

    // 3. Detección Astro
    const astroDir = path.join(compDir, 'astro');
    if (fs.existsSync(astroDir)) {
      const astroFiles = fs.readdirSync(astroDir).filter((f) => f.endsWith('.astro'));
      if (astroFiles.length > 0) {
        const astroFile = astroFiles[0];
        const compName = astroFile.replace(/\.astro$/, '');

        if (!meta.frameworks.astro) meta.frameworks.astro = {};
        meta.frameworks.astro.available = true;
        meta.frameworks.astro.component = compName;
        meta.frameworks.astro.import = `import { ${compName} } from '@synthex-engineers/refined-tech/astro';`;
        if (!meta.frameworks.astro.snippet) {
          meta.frameworks.astro.snippet = `<${compName} />`;
        }

        astroExports.push({
          slug,
          file: compName,
          compName,
        });
      }
    }

    // 4. Detección HTML
    const htmlDir = path.join(compDir, 'html');
    const snippetFile = path.join(htmlDir, 'snippet.html');
    if (fs.existsSync(snippetFile)) {
      const snippet = fs.readFileSync(snippetFile, 'utf8').trim();
      if (!meta.frameworks.html) meta.frameworks.html = {};
      meta.frameworks.html.available = true;
      meta.frameworks.html.snippet = snippet;
    }

    // Guardar meta.json actualizado
    fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2) + '\n', 'utf8');
    components.push(meta);
  }

  // 5. Regenerar Barril Angular
  if (!fs.existsSync(path.dirname(angularBarrelFile))) {
    fs.mkdirSync(path.dirname(angularBarrelFile), { recursive: true });
  }
  const angularLines = [
    '// Synthex Refined Tech: Exportaciones Canónicas de Componentes Angular 19+ Standalone',
    '// Generado automáticamente por scripts/sync-components.js — No editar manualmente',
    '',
  ];
  for (const exp of angularExports) {
    angularLines.push(`export * from '../${exp.slug}/angular/${exp.file}';`);
  }
  angularLines.push('');
  fs.writeFileSync(angularBarrelFile, angularLines.join('\n'), 'utf8');

  // 6. Regenerar Barril React
  if (!fs.existsSync(path.dirname(reactBarrelFile))) {
    fs.mkdirSync(path.dirname(reactBarrelFile), { recursive: true });
  }
  const reactLines = [
    '// Synthex Refined Tech: Exportaciones Canónicas de Componentes React 19+ (TypeScript)',
    '// Generado automáticamente por scripts/sync-components.js — No editar manualmente',
    '',
  ];
  for (const exp of reactExports) {
    reactLines.push(`export * from '../${exp.slug}/react/${exp.file}';`);
  }
  reactLines.push('');
  fs.writeFileSync(reactBarrelFile, reactLines.join('\n'), 'utf8');

  // 7. Regenerar Barril Astro
  if (!fs.existsSync(path.dirname(astroBarrelFile))) {
    fs.mkdirSync(path.dirname(astroBarrelFile), { recursive: true });
  }
  const astroLines = [
    '// Synthex Refined Tech: Exportaciones Canónicas de Componentes Astro',
    '// Generado automáticamente por scripts/sync-components.js — No editar manualmente',
    '',
  ];
  for (const exp of astroExports) {
    astroLines.push(`export { default as ${exp.compName} } from '../${exp.slug}/astro/${exp.file}.astro';`);
  }
  astroLines.push('');
  fs.writeFileSync(astroBarrelFile, astroLines.join('\n'), 'utf8');

  // 6. Actualizar Registro Maestro (registry/components.json)
  let currentRegistry = { components: [] };
  if (fs.existsSync(registryFile)) {
    try {
      currentRegistry = JSON.parse(fs.readFileSync(registryFile, 'utf8'));
    } catch {}
  }

  // Mantener orden canónico de IDs existentes si los hay
  const mergedComponents = components.map((comp) => {
    const existing = currentRegistry.components?.find((c) => c.slug === comp.slug);
    return {
      ...(existing || {}),
      ...comp,
      frameworks: {
        ...(existing?.frameworks || {}),
        ...comp.frameworks,
      },
    };
  });

  let pkgVersion = '2.0.0';
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
    if (pkg?.version) pkgVersion = pkg.version;
  } catch {}
  currentRegistry.version = pkgVersion;
  currentRegistry.updated_at = new Date().toISOString().split('T')[0];
  currentRegistry.components = mergedComponents;

  fs.writeFileSync(registryFile, JSON.stringify(currentRegistry, null, 2) + '\n', 'utf8');

  console.log(`[SRT Sync] Sincronizados exitosamente ${components.length} componentes:`);
  console.log(`  - Angular exports: ${angularExports.length}`);
  console.log(`  - React exports:   ${reactExports.length}`);
  console.log(`  - Astro exports:   ${astroExports.length}`);
  console.log(`  - Registry actualizado en: ${registryFile}`);
}

// Ejecución directa o modo --watch (solo si se invoca como CLI principal)
const isDirectRun =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectRun) {
  const isWatchMode = process.argv.includes('--watch');

  syncComponents();

  if (isWatchMode) {
    console.log('[SRT Sync] Vigilando cambios en src/components/library/ para sincronización en tiempo real...');
    let debounceTimer = null;

    fs.watch(libraryDir, { recursive: true }, (eventType, filename) => {
      if (!filename) return;
      // Ignorar cambios en los barriles autogenerados
      if (
        filename.includes('angular\\index.ts') ||
        filename.includes('react\\index.ts') ||
        filename.includes('astro\\index.ts') ||
        filename.includes('angular/index.ts') ||
        filename.includes('react/index.ts') ||
        filename.includes('astro/index.ts')
      ) {
        return;
      }

      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        console.log(`[SRT Sync] Cambio detectado (${eventType}: ${filename}), resincronizando...`);
        syncComponents();
      }, 250);
    });
  }
}
