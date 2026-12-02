import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..');
const LIB_DIR = path.join(ROOT, 'src', 'components', 'library');

function collectLibraryFiles(extensions = ['.html', '.ts', '.tsx', '.astro']): string[] {
  const files: string[] = [];
  const entries = fs.readdirSync(LIB_DIR, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory() || ['angular', 'react', 'astro'].includes(entry.name)) continue;
    const compDir = path.join(LIB_DIR, entry.name);
    const walk = (dir: string) => {
      for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, item.name);
        if (item.isDirectory()) walk(full);
        else if (extensions.some((ext) => item.name.endsWith(ext))) files.push(full);
      }
    };
    walk(compDir);
  }
  return files;
}

function hexToRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const linear = [r, g, b].map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = hexToRelativeLuminance(fgHex);
  const l2 = hexToRelativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('SRT Audit Standards — Tokens SSOT & Contraste WCAG AA', () => {
  it('sincroniza exactamente todos los tokens de color y layout entre index.ts, refined-tech.css, tailwind-preset.js y tailwind.config.mjs', async () => {
    const tokens = await import('../tokens/index');
    const presetModule = await import('../tokens/tailwind-preset.js');
    const preset = presetModule.default ?? presetModule.preset;
    const css = fs.readFileSync(path.join(ROOT, 'tokens', 'refined-tech.css'), 'utf8');
    const dts = fs.readFileSync(path.join(ROOT, 'tokens', 'tailwind-preset.d.ts'), 'utf8');
    const twConfig = fs.readFileSync(path.join(ROOT, 'tailwind.config.mjs'), 'utf8');

    // SSOT slateSurface alignment (#1E1E1E) vs slateSurface-card (#1A1A1A)
    expect(tokens.colors.slateSurface).toBe('#1E1E1E');
    expect(preset.theme.extend.colors.slateSurface).toBe('#1E1E1E');
    expect(preset.theme.extend.colors['slateSurface-card']).toBe('#1A1A1A');
    expect(tokens.colors.slateSurfaceCard).toBe('#1A1A1A');
    expect(tokens.colors.charcoalSurface).toBe('#161616');
    expect(tokens.colors.charcoalCard).toBe('#141414');
    expect(tokens.colors.slateBorderSubtle).toBe('#222222');
    expect(tokens.colors.slateBorderFocus).toBe('#E0F9B5');
    expect(tokens.colors.pistachioHover).toBe('#D2F29D');
    expect(tokens.colors.pistachioMuted).toBe('rgba(224, 249, 181, 0.15)');
    expect(tokens.colors.canvasLight).toBe('#F7F8F5');
    expect(tokens.colors.surfaceLight).toBe('#FFFFFF');
    expect(tokens.colors.borderLight).toBe('#E4E7DF');
    expect(tokens.colors.inkLight).toBe('#111111');
    expect(tokens.colors.mutedLight).toBe('#4B5563');
    expect((tokens.colors as Record<string, unknown>).electric).toBeUndefined();
    expect((tokens.shadows as Record<string, unknown>).glowElectric).toBeUndefined();
    expect(preset.theme.extend.colors.textPure).toBe('#FFFFFF');
    expect(preset.theme.extend.colors.textDark).toBe('#111111');
    expect(preset.theme.extend.colors['canvas-light']).toBe('#F7F8F5');
    expect(preset.theme.extend.colors['pistachio-hover']).toBe('#D2F29D');

    // CSS custom properties parity
    expect(css).toContain('--st-color-slate-surface: #1E1E1E;');
    expect(css).toContain('--st-color-slate-surface-card: #1A1A1A;');
    expect(css).toContain('--st-color-slate-card: #1E1E1E;');
    expect(css).toContain('--st-color-charcoal-surface: #161616;');
    expect(css).toContain('--st-color-charcoal-card: #141414;');
    expect(css).toContain('--st-color-slate-border-subtle: #222222;');
    expect(css).toContain('--st-color-pistachio-hover: #D2F29D;');
    expect(css).toContain('--st-color-canvas-light: #F7F8F5;');
    expect(css).toContain("[data-theme='light']");
    expect(css).not.toContain('#CCF586');
    expect(css).not.toContain('--st-shadow-glow-electric');

    // TypeScript preset definitions and Tailwind config consumption
    expect(dts).toContain('textPure: string;');
    expect(dts).toContain('textDark: string;');
    expect(dts).toContain('zIndex?:');
    expect(twConfig).toContain('tailwind-preset');
  });

  it('cumple WCAG AA (>= 4.5:1) para todos los tokens de texto legible sobre superficies oscuras', async () => {
    const tokens = await import('../tokens/index');
    const presetModule = await import('../tokens/tailwind-preset.js');
    const preset = presetModule.default ?? presetModule.preset;

    const surfaces = [tokens.colors.charcoal, tokens.colors.charcoalSurface, tokens.colors.slateSurface];
    const readableTextTokens = [
      tokens.colors.textPure,
      tokens.colors.snow,
      tokens.colors.pistachio,
      tokens.colors.pistachioHover,
      tokens.colors.gold,
      tokens.colors.muted,
      tokens.colors.statusSuccess,
      tokens.colors.statusWarning,
      tokens.colors.statusDanger,
      tokens.colors.statusInfo,
      preset.theme.extend.colors['muted-dark'],
    ];

    for (const fg of readableTextTokens) {
      for (const bg of surfaces) {
        const ratio = contrastRatio(fg, bg);
        expect(ratio, `Contraste insuficiente ${fg} sobre ${bg}: ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
      }
    }

    const lightSurfaces = [tokens.colors.canvasLight, tokens.colors.surfaceLight];
    const lightTextTokens = [
      tokens.colors.inkLight,
      tokens.colors.mutedLight,
      tokens.colors.pistachioInk,
      tokens.colors.statusSuccessLight,
      tokens.colors.statusWarningLight,
      tokens.colors.statusDangerLight,
      tokens.colors.statusInfoLight,
    ];

    for (const fg of lightTextTokens) {
      for (const bg of lightSurfaces) {
        const ratio = contrastRatio(fg, bg);
        expect(ratio, `Contraste insuficiente claro ${fg} sobre ${bg}: ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});

describe('SRT Audit Standards — Librería de Componentes (Sin clases arbitrarias, A11y y Reduced Motion)', () => {
  const arbitraryBracketRegex =
    /(?:^|[\s"'`])(?:[a-z-]+:)*(?:bg|text|border|border-t|border-b|border-l|border-r|max-w|min-w|max-h|min-h|w|h|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|top|left|right|bottom|z|transition|duration|scale|gap|rounded|shadow|content)-\[[^\]]+\]/;

  it('no usa clases arbitrarias con corchetes ni clases indefinidas ni w-screen/100vw en componentes', () => {
    const files = collectLibraryFiles();
    const violations: string[] = [];

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      const rel = path.relative(ROOT, file);
      if (arbitraryBracketRegex.test(content)) {
        violations.push(`${rel}: contiene clase Tailwind arbitraria [...]`);
      }
      if (/\bfont-code\b/.test(content)) {
        violations.push(`${rel}: usa clase indefinida font-code (usar font-mono)`);
      }
      if (/\bfont-body\b/.test(content)) {
        violations.push(`${rel}: usa clase indefinida font-body (usar font-sans)`);
      }
      if (/\bshadow-xs\b/.test(content)) {
        violations.push(`${rel}: usa clase indefinida shadow-xs (usar shadow-sm)`);
      }
      if (/\bw-screen\b/.test(content) || /\b100vw\b/.test(content)) {
        violations.push(`${rel}: usa w-screen o 100vw (riesgo de desbordamiento horizontal)`);
      }
      if (/\btransition-all\b/.test(content)) {
        violations.push(`${rel}: usa transition-all (listar propiedades explícitas)`);
      }
    }

    expect(violations).toEqual([]);
  });

  it('no contiene atributos SVG inválidos en React TSX ni elipsis ASCII "..." en placeholders', () => {
    const tsxFiles = collectLibraryFiles(['.tsx']);
    const jsxViolations: string[] = [];
    for (const file of tsxFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const rel = path.relative(ROOT, file);
      if (/\bstroke-(?:width|linecap|linejoin)=/.test(content)) {
        jsxViolations.push(`${rel}: atributo SVG kebab-case en TSX`);
      }
    }
    expect(jsxViolations).toEqual([]);

    const allFiles = collectLibraryFiles();
    const ellipsisViolations: string[] = [];
    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const rel = path.relative(ROOT, file);
      if (/(?:placeholder|Buscar|Seleccionar)[^"'\n]*\.\.\./.test(content)) {
        ellipsisViolations.push(`${rel}: usar carácter tipográfico … en lugar de ...`);
      }
    }
    expect(ellipsisViolations).toEqual([]);
  });

  it('incluye focus-visible:ring en componentes interactivos y overscroll-contain en modales', () => {
    const interactiveSlugs = [
      'alert-banner',
      'animated-dropdown',
      'button-outline',
      'button-primary',
      'button-secondary',
      'command-k-trigger',
      'command-palette-modal',
      'gsap-footer-bounce',
      'gsap-magnetic-button',
      'gsap-preloader',
      'help-tooltip',
      'language-selector-dropdown',
      'language-selector-pill',
      'magic-link-card',
      'modal-dialog',
      'pricing-card',
      'role-view-switcher',
      'sliding-pill-tabs',
      'solution-bento-card',
      'table-ledger-row',
      'timer-widget',
      'toggle-switch',
      'wavy-underline-heading',
      'workspace-switcher',
    ];

    const missingFocus: string[] = [];
    for (const slug of interactiveSlugs) {
      const dir = path.join(LIB_DIR, slug);
      for (const fw of ['html', 'angular', 'react', 'astro']) {
        const fwDir = path.join(dir, fw);
        if (!fs.existsSync(fwDir)) continue;
        for (const f of fs.readdirSync(fwDir)) {
          if (!/\.(html|ts|tsx|astro)$/.test(f)) continue;
          const content = fs.readFileSync(path.join(fwDir, f), 'utf8');
          const hasInteractiveControl = /<(?:button|a\s|input|select)\b/i.test(content);
          if (hasInteractiveControl && !/focus-visible:/.test(content)) {
            missingFocus.push(`${slug}/${fw}/${f}`);
          }
        }
      }
    }
    expect(missingFocus).toEqual([]);

    for (const modalSlug of ['modal-dialog', 'command-palette-modal']) {
      const dir = path.join(LIB_DIR, modalSlug);
      for (const fw of ['html', 'angular', 'react', 'astro']) {
        const fwDir = path.join(dir, fw);
        if (!fs.existsSync(fwDir)) continue;
        for (const f of fs.readdirSync(fwDir)) {
          const content = fs.readFileSync(path.join(fwDir, f), 'utf8');
          expect(content, `${modalSlug}/${fw}/${f} debe incluir overscroll-contain`).toContain('overscroll-contain');
        }
      }
    }
  });

  it('respeta prefers-reduced-motion en todos los controladores y componentes animados', () => {
    const animatedSlugs = [
      'gsap-footer-bounce',
      'gsap-magnetic-button',
      'gsap-preloader',
      'wavy-underline-heading',
      'smooth-accordion',
    ];
    const missingMotionGuard: string[] = [];

    for (const slug of animatedSlugs) {
      const dir = path.join(LIB_DIR, slug);
      for (const sub of ['angular', 'react', 'astro', 'gsap']) {
        const subDir = path.join(dir, sub);
        if (!fs.existsSync(subDir)) continue;
        for (const f of fs.readdirSync(subDir)) {
          if (!/\.(ts|tsx|astro)$/.test(f)) continue;
          const content = fs.readFileSync(path.join(subDir, f), 'utf8');
          if (!/prefers-reduced-motion/.test(content)) {
            missingMotionGuard.push(`${slug}/${sub}/${f}`);
          }
        }
      }
    }
    expect(missingMotionGuard).toEqual([]);
  });
});

describe('SRT Audit Standards — Catálogo Astro y Activos', () => {
  it('verifica favicon.svg, landmarks (h1, main, skip link), color-scheme dark y limpieza en index.astro', () => {
    expect(fs.existsSync(path.join(ROOT, 'public', 'favicon.svg'))).toBe(true);

    const layout = fs.readFileSync(path.join(ROOT, 'src', 'layouts', 'CatalogLayout.astro'), 'utf8');
    const header = fs.readFileSync(path.join(ROOT, 'src', 'components', 'core', 'Header.astro'), 'utf8');
    const navbar = fs.readFileSync(path.join(ROOT, 'src', 'components', 'core', 'FilterNavbar.astro'), 'utf8');
    const globalCss = fs.readFileSync(path.join(ROOT, 'src', 'styles', 'global.css'), 'utf8');
    const indexAstro = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'index.astro'), 'utf8');

    expect(layout).toContain('name="theme-color"');
    expect(layout).toContain('#main-content');
    expect(globalCss).toContain('color-scheme: dark');
    expect(header).toContain('<h1');
    expect(indexAstro).toContain('<main');
    expect(indexAstro).toContain('id="main-content"');
    expect(navbar).toContain('aria-pressed');
    expect(navbar).toContain('focus-visible:');

    expect(indexAstro).not.toMatch(/\btransition-all\b/);
    expect(indexAstro).not.toMatch(/\bshadow-xs\b/);
    expect(indexAstro).not.toMatch(/\btop-\[2px\]|\bleft-\[2px\]|\bmax-w-\[340px\]|\bmin-h-\[140px\]/);
    expect(indexAstro).toContain('clearInterval(timerInterval)');
  });
});
