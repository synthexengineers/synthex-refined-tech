import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { syncComponents } from './sync-components.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const defaultRootDir = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

const GENERATED_BARREL_PATHS = [
  'angular/index.ts',
  'react/index.ts',
  'astro/index.ts',
];

/**
 * Determina si una ruta reportada por fs.watch pertenece a un barril autogenerado
 * para evitar bucles infinitos de resincronización.
 */
export function shouldIgnoreWatchPath(filename) {
  if (!filename) return false;
  const normalized = String(filename).replace(/\\/g, '/');
  return GENERATED_BARREL_PATHS.some((barrel) => normalized.includes(barrel));
}

/**
 * Resuelve el comando directo con process.execPath sobre el entrypoint JS de Astro
 * para evitar `EINVAL` con envoltorios de comandos por lotes bajo Node.js >= 20.12.2 / 24 en Windows.
 */
export function resolveAstroSpawnSpec(rootDir = defaultRootDir, port = '4322') {
  const astroPkgPath = require.resolve('astro/package.json', { paths: [rootDir] });
  const astroPkg = JSON.parse(fs.readFileSync(astroPkgPath, 'utf8'));
  const binRel = typeof astroPkg.bin === 'string' ? astroPkg.bin : astroPkg.bin?.astro;
  const astroBinPath = path.resolve(path.dirname(astroPkgPath), binRel || './bin/astro.mjs');

  return {
    command: process.execPath,
    args: [astroBinPath, 'dev', '--port', String(port)],
  };
}

export function startDevServer(rootDir = defaultRootDir, port = '4322') {
  const libraryDir = path.join(rootDir, 'src', 'components', 'library');

  // 1. Sincronización inicial garantizada
  syncComponents();

  // 2. Watcher ligero en segundo plano dentro del mismo proceso
  let debounceTimer = null;
  try {
    fs.watch(libraryDir, { recursive: true }, (_eventType, filename) => {
      if (shouldIgnoreWatchPath(filename)) {
        return;
      }

      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        console.log(`[SRT Dev] Cambio en librería detectado (${filename}), sincronizando...`);
        syncComponents();
      }, 250);
    });
  } catch (e) {
    console.warn('[SRT Dev] No se pudo inicializar fs.watch:', e);
  }

  // 3. Iniciar servidor Astro directamente con Node.js (sin envoltorios .cmd)
  const spec = resolveAstroSpawnSpec(rootDir, port);
  const astro = spawn(spec.command, spec.args, {
    stdio: 'inherit',
    cwd: rootDir,
  });

  astro.on('close', (code) => {
    process.exit(code ?? 0);
  });

  return astro;
}

const isDirectRun =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectRun) {
  startDevServer();
}
