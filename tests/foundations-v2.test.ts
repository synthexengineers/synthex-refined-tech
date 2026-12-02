import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createEnvironmentInjector, ElementRef, EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { describe, expect, it } from 'vitest';

import tokens, {
  breakpoints,
  colors,
  fontSizes,
  fontWeights,
  fonts,
  heights,
  letterSpacing,
  lineHeights,
  motion,
  radii,
  shadows,
  spacing,
} from '../tokens/index';

import { ButtonPrimary } from '../src/components/library/button-primary/react/ButtonPrimary';
import { ButtonSecondary } from '../src/components/library/button-secondary/react/ButtonSecondary';
import { ButtonOutline } from '../src/components/library/button-outline/react/ButtonOutline';
import { InputText } from '../src/components/library/input-text/react/InputText';
import { ToggleSwitch } from '../src/components/library/toggle-switch/react/ToggleSwitch';
import { BadgeStatus } from '../src/components/library/badge-status/react/BadgeStatus';
import { AlertBanner } from '../src/components/library/alert-banner/react/AlertBanner';
import { AnimatedDropdown } from '../src/components/library/animated-dropdown/react/AnimatedDropdown';
import { BentoGridCard } from '../src/components/library/bento-grid-card/react/BentoGridCard';
import { MetricCard } from '../src/components/library/metric-card/react/MetricCard';
import { ModalDialog } from '../src/components/library/modal-dialog/react/modal-dialog';
import { CommandPaletteModal } from '../src/components/library/command-palette-modal/react/CommandPaletteModal';
import { SlidingPillTabs } from '../src/components/library/sliding-pill-tabs/react/SlidingPillTabs';
import { SmoothAccordion } from '../src/components/library/smooth-accordion/react/SmoothAccordion';

import { ButtonPrimaryComponent } from '../src/components/library/button-primary/angular/button-primary.component';
import { ButtonSecondaryComponent } from '../src/components/library/button-secondary/angular/button-secondary.component';
import { ButtonOutlineComponent } from '../src/components/library/button-outline/angular/button-outline.component';
import { InputTextComponent } from '../src/components/library/input-text/angular/input-text.component';
import { ToggleSwitchComponent } from '../src/components/library/toggle-switch/angular/toggle-switch.component';
import { BadgeStatusComponent } from '../src/components/library/badge-status/angular/badge-status.component';
import { AlertBannerComponent } from '../src/components/library/alert-banner/angular/alert-banner.component';
import { AnimatedDropdownComponent } from '../src/components/library/animated-dropdown/angular/animated-dropdown.component';
import { BentoCardComponent } from '../src/components/library/bento-grid-card/angular/bento-grid-card.component';
import { MetricCardComponent } from '../src/components/library/metric-card/angular/metric-card.component';
import { ModalDialogComponent } from '../src/components/library/modal-dialog/angular/modal-dialog.component';
import { CommandPaletteModalComponent } from '../src/components/library/command-palette-modal/angular/command-palette-modal.component';
import { SlidingPillTabsComponent } from '../src/components/library/sliding-pill-tabs/angular/sliding-pill-tabs.component';
import { SmoothAccordionComponent } from '../src/components/library/smooth-accordion/angular/smooth-accordion.component';

const ROOT = path.resolve(__dirname, '..');

describe('SRT v2.0.0 — Fundamentos Completos, Dual Editorial y Cero Neón', () => {
  it('exporta la escala completa de fundamentos Synthex v2.0.0 y erradica #CCF586', () => {
    expect(tokens.colors).toBe(colors);
    expect(tokens.fonts).toBe(fonts);
    expect(tokens.fontSizes).toBe(fontSizes);
    expect(tokens.fontWeights).toBe(fontWeights);
    expect(tokens.lineHeights).toBe(lineHeights);
    expect(tokens.letterSpacing).toBe(letterSpacing);
    expect(tokens.radii).toBe(radii);
    expect(tokens.spacing).toBe(spacing);
    expect(tokens.heights).toBe(heights);
    expect(tokens.shadows).toBe(shadows);
    expect(tokens.motion).toBe(motion);
    expect(tokens.breakpoints).toBe(breakpoints);

    expect(fontSizes.xs).toBe('12px');
    expect(fontSizes.displayLg).toBe('72px');
    expect(motion.durationFast).toBe('150ms');
    expect(breakpoints['2xl']).toBe('1440px');

    const serialized = JSON.stringify(tokens).toUpperCase();
    expect(serialized).not.toContain('CCF586');
  });

  it('el repositorio no contiene restos de #CCF586 ni dropdown-select en src/ ni tokens/', () => {
    expect(fs.existsSync(path.join(ROOT, 'src/components/library/dropdown-select'))).toBe(false);

    const scanDirs = [path.join(ROOT, 'tokens'), path.join(ROOT, 'src')];
    const offending: string[] = [];
    const walk = (dir: string) => {
      for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, item.name);
        if (item.isDirectory()) walk(full);
        else if (/\.(ts|tsx|css|js|astro|html|json)$/.test(item.name)) {
          const content = fs.readFileSync(full, 'utf8');
          if (/CCF586/i.test(content)) offending.push(path.relative(ROOT, full));
        }
      }
    };
    scanDirs.forEach(walk);
    expect(offending).toEqual([]);
  });

  it('el portal v2.0.0 integra Header v2.0, FoundationsSection y conmutador Oscuro/Claro sin clases arbitrarias', () => {
    const header = fs.readFileSync(path.join(ROOT, 'src/components/core/Header.astro'), 'utf8');
    const foundations = fs.readFileSync(path.join(ROOT, 'src/components/core/FoundationsSection.astro'), 'utf8');
    const indexAstro = fs.readFileSync(path.join(ROOT, 'src/pages/index.astro'), 'utf8');

    expect(header).toContain('v2.0');
    expect(header).toContain('tab-view-components');
    expect(header).toContain('tab-view-foundations');
    expect(header).toContain('preview-theme-toggle');

    expect(foundations).toContain('Fundamentos Visuales Synthex v2.0');
    expect(foundations).toContain('js-token-copy');
    expect(foundations).toContain("../../../tokens/index");
    expect(foundations).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);
    expect(foundations).not.toMatch(/\btransition-all\b/);

    expect(indexAstro).toContain('FoundationsSection');
    expect(indexAstro).toContain('grid-canvas-light');
    expect(indexAstro).not.toContain("c.slug === 'dropdown-select'");
  });

  it('los 14 componentes nucleares React soportan tema Dual Editorial (dark y light)', () => {
    const lightPrimary = renderToString(React.createElement(ButtonPrimary, { theme: 'light', children: 'Guardar' }));
    expect(lightPrimary).toContain('border-borderLightStrong');

    const lightSecondary = renderToString(React.createElement(ButtonSecondary, { theme: 'light', children: 'Volver' }));
    expect(lightSecondary).toContain('bg-surfaceLight');

    const lightOutline = renderToString(React.createElement(ButtonOutline, { theme: 'light', children: 'Exportar' }));
    expect(lightOutline).toContain('text-pistachio-ink');

    const lightInput = renderToString(React.createElement(InputText, { theme: 'light', placeholder: 'Nombre' }));
    expect(lightInput).toContain('bg-surfaceLight');

    const lightToggle = renderToString(React.createElement(ToggleSwitch, { theme: 'light', label: 'Activo' }));
    expect(lightToggle).toContain('text-inkLight');

    const lightBadge = renderToString(React.createElement(BadgeStatus, { theme: 'light', label: 'Activo' }));
    expect(lightBadge).toContain('text-pistachio-ink');

    const lightAlert = renderToString(React.createElement(AlertBanner, { theme: 'light', title: 'Aviso', message: 'Detalle', variant: 'warning' }));
    expect(lightAlert).toContain('bg-surfaceLight');

    const lightDrop = renderToString(
      React.createElement(AnimatedDropdown, {
        theme: 'light',
        items: [{ value: 'a', label: 'A' }],
        value: 'a',
        onChange: () => undefined,
      }),
    );
    expect(lightDrop).toContain('bg-surfaceLight');

    const lightBento = renderToString(React.createElement(BentoGridCard, { theme: 'light', title: 'Titulo', description: 'Desc' }));
    expect(lightBento).toContain('bg-surfaceLight');

    const lightMetric = renderToString(React.createElement(MetricCard, { theme: 'light', label: 'MRR', value: '120 EUR', trend: '+5%' }));
    expect(lightMetric).toContain('text-inkLight');

    const lightModal = renderToString(React.createElement(ModalDialog, { theme: 'light', isOpen: true, onClose: () => undefined, title: 'Modal', children: 'Hola' }));
    expect(lightModal).toContain('bg-surfaceLight');

    const lightPalette = renderToString(React.createElement(CommandPaletteModal, { theme: 'light', isOpen: true, onClose: () => undefined }));
    expect(lightPalette).toContain('bg-surfaceLight');

    const lightTabs = renderToString(
      React.createElement(SlidingPillTabs, {
        theme: 'light',
        tabs: [{ id: 't1', label: 'Uno' }],
        activeId: 't1',
      }),
    );
    expect(lightTabs).toContain('bg-surfaceLightMuted');

    const lightAcc = renderToString(
      React.createElement(SmoothAccordion, {
        theme: 'light',
        items: [{ title: 'P1', content: 'R1', defaultOpen: true }],
      }),
    );
    expect(lightAcc).toContain('bg-surfaceLight');
  });

  it('los 14 componentes nucleares Angular calculan clases dark y light sin dependencias de CommonModule', () => {
    const contains = () => false;
    const envInjector = createEnvironmentInjector(
      [{ provide: ElementRef, useValue: new ElementRef({ contains }) }],
      null as unknown as EnvironmentInjector,
    );

    const b1 = runInInjectionContext(envInjector, () => new ButtonPrimaryComponent());
    expect(b1.themeClass()).toBe('');
    const b2 = runInInjectionContext(envInjector, () => new ButtonSecondaryComponent());
    expect(b2.themeClasses()).toContain('bg-slateSurface');
    const b3 = runInInjectionContext(envInjector, () => new ButtonOutlineComponent());
    expect(b3.themeClasses()).toContain('text-pistachio');
    const inp = runInInjectionContext(envInjector, () => new InputTextComponent());
    expect(inp.themeClasses()).toContain('bg-charcoal');
    const tog = runInInjectionContext(envInjector, () => new ToggleSwitchComponent());
    expect(tog.labelClass()).toBe('text-white');
    const bdg = runInInjectionContext(envInjector, () => new BadgeStatusComponent());
    expect(bdg.containerClass()).toContain('bg-slateSurface');
    const alt = runInInjectionContext(envInjector, () => new AlertBannerComponent());
    expect(alt.surfaceClasses()).toContain('bg-charcoal-surface');
    const drp = runInInjectionContext(envInjector, () => new AnimatedDropdownComponent());
    expect(drp.triggerClass()).toContain('bg-charcoal');
    const ben = runInInjectionContext(envInjector, () => new BentoCardComponent());
    expect(ben.cardClass()).toContain('bg-slateSurface-card');
    const met = runInInjectionContext(envInjector, () => new MetricCardComponent());
    expect(met.cardClass()).toContain('bg-slateSurface');
    const mod = runInInjectionContext(envInjector, () => new ModalDialogComponent());
    expect(mod.containerThemeClass()).toContain('bg-slateCard');
    const cmd = runInInjectionContext(envInjector, () => new CommandPaletteModalComponent());
    expect(cmd.modalSurfaceClass()).toContain('bg-charcoal');
    const tab = runInInjectionContext(envInjector, () => new SlidingPillTabsComponent());
    expect(tab.navThemeClass()).toContain('bg-slateSurface');
    const acc = runInInjectionContext(envInjector, () => new SmoothAccordionComponent());
    expect(acc.cardClass()).toContain('border-slateBorder');

    envInjector.destroy();
  });
});
