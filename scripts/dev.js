import { spawn } from 'node:child_process';
import { syncComponents } from './sync-components.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const libraryDir = path.join(rootDir, 'src', 'components', 'library');

// 1. Sincronización inicial garantizada
syncComponents();

// 2. Watcher ligero en segundo plano dentro del mismo proceso
let debounceTimer = null;
try {
  fs.watch(libraryDir, { recursive: true }, (_eventType, filename) => {
    if (!filename) return;
    if (
      filename.includes('angular\\index.ts') ||
      filename.includes('react\\index.ts') ||
      filename.includes('angular/index.ts') ||
      filename.includes('react/index.ts')
    ) {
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

// 3. Iniciar servidor Astro
const isWin = process.platform === 'win32';
const cmd = isWin ? 'npx.cmd' : 'npx';
const astro = spawn(cmd, ['astro', 'dev', '--port', '4322'], {
  stdio: 'inherit',
  cwd: rootDir,
});

astro.on('close', (code) => {
  process.exit(code ?? 0);
});
