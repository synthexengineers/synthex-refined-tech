import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

const libraryDir = path.resolve(__dirname, '../src/components/library');

describe('Corrección Visual y Física SRT: FooterBounceCurve y Altura Uniforme h-8', () => {
  describe('1. FooterBounceCurve.astro: Despegue anticipado y colchón de 36px sobre #footer-contact-card', () => {
    const bouncePath = path.join(libraryDir, 'gsap-footer-bounce/astro/FooterBounceCurve.astro');

    it('calibra STRETCH_PIXELS (48/68px), MAX_SAG_PIXELS (38/52px) y mide #footer-contact-card con 36px de margen', () => {
      const content = fs.readFileSync(bouncePath, 'utf-8');

      expect(content).toMatch(/const\s+STRETCH_PIXELS\s*=\s*isMobile\s*\?\s*48\s*:\s*68\s*;/);
      expect(content).toMatch(/const\s+MAX_SAG_PIXELS\s*=\s*isMobile\s*\?\s*38\s*:\s*52\s*;/);

      expect(content).toContain('document.getElementById("footer-contact-card")');
      expect(content).toContain('wrap.parentElement?.querySelector(".max-w-4xl, .max-w-3xl")');
      expect(content).toContain('cardTopOffset - 36');
      expect(content).toContain('const maxC = (2 * maxSagPx * 1000) / H;');

      expect(content).toMatch(/const\s+snapC\s*=\s*Math\.min\(\s*maxC\s*,\s*\(\s*1\.5\s*\*\s*STRETCH_PIXELS\s*\*\s*1000\s*\)\s*\/\s*H\s*\)\s*;/);
      expect(content).toMatch(/const\s+currentC\s*=\s*Math\.min\(\s*maxC\s*,\s*\(\s*1\.5\s*\*\s*S\s*\*\s*1000\s*\)\s*\/\s*H\s*\)\s*;/);
    });

    it('mantiene intactas las protecciones iOS WebKit y parámetros del tween elástico', () => {
      const content = fs.readFileSync(bouncePath, 'utf-8');

      expect(content).toMatch(/ScrollTrigger\.config\(\s*\{\s*ignoreMobileResize:\s*true\s*\}\s*\)/);
      const pathMatch = content.match(/<path[\s\S]*?id=["']bouncy-path["'][\s\S]*?\/>/);
      expect(pathMatch).not.toBeNull();
      expect(pathMatch![0]).not.toContain('filter="url(#footer-bounce-grain)"');

      expect(content).toMatch(/let\s+rafPending\s*=\s*false/);
      expect(content).toMatch(/activeCleanup\s*=\s*\(\)\s*=>\s*\{[\s\S]*?cancelAnimationFrame/);
      expect(content).toContain('lastWindowWidth');
      expect(content).toMatch(/Math\.abs\([^)]*lastWindowWidth[^)]*\)\s*>\s*2/);
      expect(content).toMatch(/Math\.abs\([^)]*lastBodyHeight[^)]*\)\s*>\s*15/);
      expect(content).toMatch(/if\s*\(\s*S\s*<=\s*10\s*\)/);
      expect(content).toMatch(/duration:\s*1\.45[\s\S]*?ease:\s*["']elastic\.out\(1\.25,\s*0\.32\)["']/);
    });
  });

  describe('2. Altura uniforme h-8 (32px) en language-selector-pill', () => {
    const pillFiles = [
      { name: 'Astro', file: 'language-selector-pill/astro/LanguageSelectorPill.astro', isAstro: true },
      { name: 'React', file: 'language-selector-pill/react/LanguageSelectorPill.tsx', isAstro: false },
      { name: 'Angular', file: 'language-selector-pill/angular/language-selector-pill.component.ts', isAstro: false },
      { name: 'HTML', file: 'language-selector-pill/html/snippet.html', isAstro: false },
    ];

    for (const entry of pillFiles) {
      it(`${entry.name}: usa h-8, justify-center, leading-none y box-border sin py-1.5 ni clases arbitrarias Tailwind`, () => {
        const content = fs.readFileSync(path.join(libraryDir, entry.file), 'utf-8');
        const classMatch = content.match(/(?:class|className)=\s*\{?(?:["'`])([^"'`]*?)(?:["'`])/);
        expect(classMatch).not.toBeNull();
        const classes = classMatch![1];

        expect(classes).not.toContain('py-1.5');
        expect(classes).toContain('h-8');
        expect(classes).toContain('inline-flex');
        expect(classes).toContain('items-center');
        expect(classes).toContain('justify-center');
        expect(classes).toContain('leading-none');
        expect(classes).toContain('box-border');
        expect(classes).not.toMatch(/\[[^\]]+\]/);

        if (entry.isAstro) {
          expect(content).toContain('id="lang-toggle-btn"');
          expect(content).toContain('data-target-lang');
          expect(content).toContain('lang-current-label');
          expect(content).toContain('lang-target-label');
          expect(classes).toContain('shrink-0');
        }
      });
    }
  });

  describe('3. Altura uniforme h-8 (32px) en command-k-trigger', () => {
    const triggerFiles = [
      { name: 'React', file: 'command-k-trigger/react/CommandKTrigger.tsx' },
      { name: 'Angular', file: 'command-k-trigger/angular/command-k-trigger.component.ts' },
      { name: 'HTML', file: 'command-k-trigger/html/snippet.html' },
    ];

    for (const entry of triggerFiles) {
      it(`${entry.name}: botón h-8 leading-none box-border sin py-1.5 y <kbd> interno h-5 leading-none sin py-0.5`, () => {
        const content = fs.readFileSync(path.join(libraryDir, entry.file), 'utf-8');

        const buttonClassMatch = content.match(/<button[\s\S]*?(?:class|className)=\s*\{?(?:["'`])([^"'`]*?)(?:["'`])/);
        expect(buttonClassMatch).not.toBeNull();
        const buttonClasses = buttonClassMatch![1];
        expect(buttonClasses).not.toContain('py-1.5');
        expect(buttonClasses).toContain('h-8');
        expect(buttonClasses).toContain('leading-none');
        expect(buttonClasses).toContain('box-border');
        expect(buttonClasses).not.toMatch(/\[[^\]]+\]/);

        const kbdClassMatch = content.match(/<kbd[\s\S]*?(?:class|className)=\s*\{?(?:["'`])([^"'`]*?)(?:["'`])/);
        expect(kbdClassMatch).not.toBeNull();
        const kbdClasses = kbdClassMatch![1];
        expect(kbdClasses).not.toContain('py-0.5');
        expect(kbdClasses).toContain('inline-flex');
        expect(kbdClasses).toContain('items-center');
        expect(kbdClasses).toContain('justify-center');
        expect(kbdClasses).toContain('h-5');
        expect(kbdClasses).toContain('px-1.5');
        expect(kbdClasses).toContain('rounded');
        expect(kbdClasses).toContain('leading-none');
        expect(kbdClasses).not.toMatch(/\[[^\]]+\]/);
      });
    }
  });
});
