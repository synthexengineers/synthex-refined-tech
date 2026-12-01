import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

const rootDir = path.resolve(__dirname, '..');
const libraryDir = path.join(rootDir, 'src', 'components', 'library');

describe('SRT Adaptive iOS 60fps, Production Sync & Living Preview Audit', () => {
  it('Preloader.astro conserva los regex de desktop y degrada en iOS/touch sin MorphSVGPlugin', () => {
    const preloaderPath = path.join(libraryDir, 'gsap-preloader/astro/Preloader.astro');
    const content = fs.readFileSync(preloaderPath, 'utf-8');

    expect(content).toContain('try {');
    expect(content).toContain('sessionStorage.setItem');
    expect(content).toContain('gsap.delayedCall(0.35, notifyPageReady)');
    expect(content).toMatch(/gsap\.to\(\s*curtain,\s*\{[\s\S]*?duration:\s*0\.65[\s\S]*?ease:\s*['"]power3\.inOut['"]/);
    expect(content).not.toMatch(/onStart:\s*\(\)\s*=>\s*\{[\s\S]*?notifyPageReady\(\)/);

    expect(content).toContain('pointer: coarse');
    expect(content).toContain('hover: none');
    expect(content).toContain('maxTouchPoints');
    expect(content).toContain('delay: 0.25');
  });

  it('FooterBounceCurve.astro conserva los regex de desktop y usa ruta estática + IntersectionObserver en iOS/touch', () => {
    const bouncePath = path.join(libraryDir, 'gsap-footer-bounce/astro/FooterBounceCurve.astro');
    const content = fs.readFileSync(bouncePath, 'utf-8');

    expect(content).toMatch(/Math\.abs\([^)]*lastBodyHeight[^)]*\)\s*>\s*\d+/);
    const pathMatch = content.match(/<path[\s\S]*?id=["']bouncy-path["'][\s\S]*?\/>/);
    expect(pathMatch).not.toBeNull();
    expect(pathMatch![0]).not.toContain('filter="url(#footer-bounce-grain)"');
    expect(content).toMatch(/ScrollTrigger\.config\(\s*\{\s*ignoreMobileResize:\s*true\s*\}\s*\)/);
    expect(content).toContain('lastWindowWidth');
    expect(content).toMatch(/Math\.abs\([^)]*lastWindowWidth[^)]*\)\s*>\s*2/);
    expect(content).toMatch(/let\s+rafPending\s*=\s*false/);
    expect(content).toContain('requestAnimationFrame');
    expect(content).toMatch(/activeCleanup\s*=\s*\(\)\s*=>\s*\{[\s\S]*?cancelAnimationFrame/);
    expect(content).toMatch(/const\s+STRETCH_PIXELS\s*=\s*isMobile\s*\?\s*48\s*:\s*68/);
    expect(content).toMatch(/const\s+MAX_SAG_PIXELS\s*=\s*isMobile\s*\?\s*38\s*:\s*52/);
    expect(content).toContain('footer-contact-card');
    expect(content).toMatch(/cardTopOffset\s*-\s*36/);
    expect(content).toMatch(/duration:\s*1\.45[\s\S]*?ease:\s*["']elastic\.out\(1\.25,\s*0\.32\)["']/);

    expect(content).toContain('isStaticAdaptiveMode');
    expect(content).toContain('M 0,32 Q 720,0 1440,32 L 1440,1000 L 0,1000 Z');
    expect(content).toContain('IntersectionObserver');
  });

  it('WavyUnderlineHeading.astro incluye try/catch para getTotalLength() y autoRound: false', () => {
    const wavyPath = path.join(libraryDir, 'wavy-underline-heading/astro/WavyUnderlineHeading.astro');
    const content = fs.readFileSync(wavyPath, 'utf-8');

    expect(content).toContain('try {');
    expect(content).toContain('getTotalLength()');
    expect(content).toContain('320');
    expect(content).toContain('autoRound: false');
  });

  it('LanguageSelectorPill.astro usa token pistachio y contraste WCAG AA (slate-300/slate-400)', () => {
    const pillPath = path.join(libraryDir, 'language-selector-pill/astro/LanguageSelectorPill.astro');
    const content = fs.readFileSync(pillPath, 'utf-8');

    expect(content).not.toContain('brand-pistachio');
    expect(content).toContain('text-pistachio');
    expect(content).toContain('text-slate-300');
    expect(content).toContain('text-slate-400');
    expect(content).not.toContain('text-white/30');
    expect(content).not.toContain('text-white/40');
  });

  it('SolutionBentoCard y ProcessStepCard no usan transition-all duration-300', () => {
    const astroFiles = [
      'solution-bento-card/astro/SolutionBentoCard.astro',
      'process-step-card/astro/ProcessStepCard.astro',
    ];
    for (const rel of astroFiles) {
      const content = fs.readFileSync(path.join(libraryDir, rel), 'utf-8');
      expect(content, rel).not.toContain('transition-all duration-300');
      expect(content, rel).toContain('transition-[border-color,background-color,box-shadow] duration-300');
    }

    const otherFiles = [
      'solution-bento-card/react/SolutionBentoCard.tsx',
      'solution-bento-card/angular/solution-bento-card.component.ts',
      'solution-bento-card/html/snippet.html',
      'process-step-card/react/ProcessStepCard.tsx',
      'process-step-card/angular/process-step-card.component.ts',
      'process-step-card/html/snippet.html',
    ];
    for (const rel of otherFiles) {
      const content = fs.readFileSync(path.join(libraryDir, rel), 'utf-8');
      expect(content, rel).not.toContain('transition-all duration-300');
    }
  });

  it('ClientTrustCard usa layout editorial de 12 columnas sin datos privados de clientes', () => {
    const files = [
      'client-trust-card/astro/ClientTrustCard.astro',
      'client-trust-card/react/ClientTrustCard.tsx',
      'client-trust-card/angular/client-trust-card.component.ts',
      'client-trust-card/html/snippet.html',
    ];
    for (const rel of files) {
      const content = fs.readFileSync(path.join(libraryDir, rel), 'utf-8');
      expect(content, rel).not.toMatch(/SD-M|sd-kpi|sd-m-logo/i);
      expect(content, rel).toContain('md:grid-cols-12');
      expect(content, rel).toContain('md:col-span-4');
      expect(content, rel).toContain('md:col-span-8');
      expect(content, rel).toContain('↗');
    }
  });

  it('ManifestoIconBox.astro y CommandKTrigger.astro soportan variantes y tokens SRT', () => {
    const box = fs.readFileSync(path.join(libraryDir, 'manifesto-icon-box/astro/ManifestoIconBox.astro'), 'utf-8');
    expect(box).toContain("'synthex' | 'shield' | 'padlock'");
    expect(box).toContain("'sm' | 'md' | 'lg'");
    expect(box).toContain("'dark' | 'pistachio'");
    expect(box).not.toContain('brand-');

    const cmd = fs.readFileSync(path.join(libraryDir, 'command-k-trigger/astro/CommandKTrigger.astro'), 'utf-8');
    expect(cmd).toContain('data-open-cmd');
    expect(cmd).toContain('⌘K');
    expect(cmd).not.toContain('brand-');
  });

  it('Living Preview (Header, FilterNavbar, index.astro) corrige los 6 bugs UX/UI', () => {
    const header = fs.readFileSync(path.join(rootDir, 'src/components/core/Header.astro'), 'utf-8');
    const navbar = fs.readFileSync(path.join(rootDir, 'src/components/core/FilterNavbar.astro'), 'utf-8');
    const index = fs.readFileSync(path.join(rootDir, 'src/pages/index.astro'), 'utf-8');

    expect(header).not.toContain('>17<');
    expect(header).toContain('{totalCount}');

    expect(navbar).toContain('data-tech="astro"');
    expect(navbar).toContain('data-cat="forms"');
    expect(navbar).toContain('data-cat="overlays"');

    expect(index).toContain('group/copy');
    expect(index).toContain('group-hover/copy:text-charcoal');
    expect(index).not.toContain('group-copy-hover');
    expect(index).toContain('role="status"');
    expect(index).toContain('aria-live="polite"');
    expect(index).not.toContain('bouncy-path-demo');
    expect(index).not.toContain('js-demo-select');
    expect(index).toContain("const frameworks = ['angular', 'react', 'astro', 'html']");
    expect(index).toContain('initGlobalDelegation');
    expect(index).toContain('!isTouchOrMobile && !prefersReducedMotion');
  });
});
