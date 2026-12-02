import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { resolveAstroSpawnSpec, shouldIgnoreWatchPath } from '../scripts/dev.js';

const ROOT = path.resolve(__dirname, '..');

describe('SRT Dev Script (scripts/dev.js) — Prevención de spawn EINVAL en Windows Node 24', () => {
  it('resuelve process.execPath + binario JS de Astro en lugar de npx.cmd', () => {
    const spec = resolveAstroSpawnSpec(ROOT, '4322');

    expect(spec.command).toBe(process.execPath);
    expect(spec.command.toLowerCase()).not.toMatch(/\.cmd$|\.bat$/);
    expect(spec.args[0]).toMatch(/astro\.mjs$/);
    expect(fs.existsSync(spec.args[0])).toBe(true);
    expect(spec.args.slice(1)).toEqual(['dev', '--port', '4322']);
  });

  it('ignora los barriles autogenerados (angular, react, astro) en fs.watch con separadores Windows o POSIX', () => {
    expect(shouldIgnoreWatchPath('angular\\index.ts')).toBe(true);
    expect(shouldIgnoreWatchPath('angular/index.ts')).toBe(true);
    expect(shouldIgnoreWatchPath('react\\index.ts')).toBe(true);
    expect(shouldIgnoreWatchPath('react/index.ts')).toBe(true);
    expect(shouldIgnoreWatchPath('astro\\index.ts')).toBe(true);
    expect(shouldIgnoreWatchPath('astro/index.ts')).toBe(true);

    expect(shouldIgnoreWatchPath('button-primary\\react\\ButtonPrimary.tsx')).toBe(false);
    expect(shouldIgnoreWatchPath('')).toBe(false);
  });

  it('el código fuente de scripts/dev.js no invoca npx.cmd directamente', () => {
    const devSource = fs.readFileSync(path.join(ROOT, 'scripts', 'dev.js'), 'utf8');
    expect(devSource).not.toContain('npx.cmd');
    expect(devSource).not.toMatch(/shell:\s*true/);
  });
});
