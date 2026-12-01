import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import {
  createEnvironmentInjector,
  ElementRef,
  EnvironmentInjector,
  runInInjectionContext,
  signal,
} from '@angular/core';
import { parseTemplate } from '@angular/compiler';
import { describe, expect, it, vi } from 'vitest';
import { AnimatedDropdownComponent } from '../src/components/library/animated-dropdown/angular/animated-dropdown.component';
import { BadgeStatusComponent } from '../src/components/library/badge-status/angular/badge-status.component';
import { BadgeStatus } from '../src/components/library/badge-status/react/BadgeStatus';
import { BentoCardComponent } from '../src/components/library/bento-grid-card/angular/bento-grid-card.component';
import { BentoGridCard } from '../src/components/library/bento-grid-card/react/BentoGridCard';
import { CommandKTriggerComponent } from '../src/components/library/command-k-trigger/angular/command-k-trigger.component';
import { DropdownSelectComponent } from '../src/components/library/dropdown-select/angular/dropdown-select.component';
import { MetricCardComponent } from '../src/components/library/metric-card/angular/metric-card.component';
import { MetricCard } from '../src/components/library/metric-card/react/MetricCard';
import { ModalDialogComponent } from '../src/components/library/modal-dialog/angular/modal-dialog.component';
import { ModalDialog } from '../src/components/library/modal-dialog/react/modal-dialog';
import { RoleViewSwitcherComponent } from '../src/components/library/role-view-switcher/angular/role-view-switcher.component';
import { WorkspaceSwitcherComponent } from '../src/components/library/workspace-switcher/angular/workspace-switcher.component';
import { WorkspaceSwitcher } from '../src/components/library/workspace-switcher/react/WorkspaceSwitcher';
import { CommandPaletteModalComponent } from '../src/components/library/command-palette-modal/angular/command-palette-modal.component';
import { CommandPaletteModal } from '../src/components/library/command-palette-modal/react/CommandPaletteModal';
import { SmoothAccordionComponent } from '../src/components/library/smooth-accordion/angular/smooth-accordion.component';
import { SmoothAccordion } from '../src/components/library/smooth-accordion/react/SmoothAccordion';
import { SlidingPillTabsComponent } from '../src/components/library/sliding-pill-tabs/angular/sliding-pill-tabs.component';
import { SlidingPillTabs } from '../src/components/library/sliding-pill-tabs/react/SlidingPillTabs';

const libraryDir = path.resolve(__dirname, '../src/components/library');

const auditedSlugs = [
  'animated-dropdown',
  'modal-dialog',
  'metric-card',
  'bento-grid-card',
  'badge-status',
  'command-k-trigger',
  'command-palette-modal',
  'smooth-accordion',
  'sliding-pill-tabs',
  'role-view-switcher',
  'workspace-switcher',
];

describe('SRT Audit & Upgrade: Angular 22 Standalone Components', () => {
  describe('Gobernanza visual SRT y validez de plantillas Angular', () => {
    for (const slug of auditedSlugs) {
      it(`${slug}: plantilla Angular válida sin colores prohibidos (amber/emerald/blue/red-500) ni clases arbitrarias`, () => {
        const angularDir = path.join(libraryDir, slug, 'angular');
        const tsFile = fs.readdirSync(angularDir).find((f: string) => f.endsWith('.component.ts'));
        expect(tsFile).toBeDefined();

        const fullPath = path.join(angularDir, tsFile!);
        const source = fs.readFileSync(fullPath, 'utf8');
        const templateMatch = source.match(/template:\s*`([\s\S]*?)`,?\s*\n\s*\}\)/);
        expect(templateMatch).not.toBeNull();

        const template = templateMatch![1];
        const parsed = parseTemplate(template, fullPath);
        expect(parsed.errors ?? []).toEqual([]);

        expect(template).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);
        expect(source).not.toMatch(/\b(?:bg|text|border)-(?:amber|emerald|blue)-\d+\b/);
        expect(source).not.toMatch(/\b(?:bg|text|border)-red-500\b/);
      });
    }
  });

  describe('AnimatedDropdownComponent DI sin emitDecoratorMetadata', () => {
    it('usa inject(ElementRef) en lugar de constructor(private hostEl: ElementRef) para compatibilidad con esbuild/tsup', () => {
      const source = fs.readFileSync(
        path.join(libraryDir, 'animated-dropdown/angular/animated-dropdown.component.ts'),
        'utf8',
      );
      expect(source).toContain('inject(ElementRef)');
      expect(source).not.toMatch(/constructor\s*\(\s*private\s+hostEl/);
      expect(source).not.toContain('CommonModule');
    });

    it('instancia AnimatedDropdownComponent con ElementRef provisto vía EnvironmentInjector y cierra con Escape', () => {
      const contains = (node: unknown) => node === 'inside';
      const envInjector = createEnvironmentInjector(
        [{ provide: ElementRef, useValue: new ElementRef({ contains }) }],
        null as unknown as EnvironmentInjector,
      );
      const comp = runInInjectionContext(envInjector, () => new AnimatedDropdownComponent());
      comp.toggle();
      expect(comp.isOpen()).toBe(true);
      comp.onEscapeKey();
      expect(comp.isOpen()).toBe(false);
      envInjector.destroy();
    });
  });

  describe('DropdownSelectComponent DI sin emitDecoratorMetadata', () => {
    it('usa inject(ElementRef) sin constructor(private hostEl: ElementRef) ni CommonModule y soporta selección', () => {
      const source = fs.readFileSync(
        path.join(libraryDir, 'dropdown-select/angular/dropdown-select.component.ts'),
        'utf8',
      );
      expect(source).toContain('inject(ElementRef)');
      expect(source).not.toMatch(/constructor\s*\(\s*private\s+hostEl/);
      expect(source).not.toContain('CommonModule');

      const contains = (node: unknown) => node === 'inside';
      const envInjector = createEnvironmentInjector(
        [{ provide: ElementRef, useValue: new ElementRef({ contains }) }],
        null as unknown as EnvironmentInjector,
      );
      const comp = runInInjectionContext(envInjector, () => new DropdownSelectComponent());
      comp.toggle();
      expect(comp.isOpen()).toBe(true);
      comp.select({ value: 'ledger', label: 'Synthex Ledger' });
      expect(comp.value()).toBe('ledger');
      expect(comp.isOpen()).toBe(false);
      comp.onClickOutside({ target: 'outside' } as unknown as MouseEvent);
      expect(comp.isOpen()).toBe(false);
      envInjector.destroy();
    });
  });

  describe('ModalDialogComponent (SRT-MOD-01)', () => {
    it('usa max-h-modal (sin max-h-[90vh]), role="dialog", aria-modal="true" y sin CommonModule', () => {
      const source = fs.readFileSync(
        path.join(libraryDir, 'modal-dialog/angular/modal-dialog.component.ts'),
        'utf8',
      );
      expect(source).toContain('max-h-modal');
      expect(source).not.toContain('max-h-[90vh]');
      expect(source).toContain('role="dialog"');
      expect(source).toContain('aria-modal="true"');
      expect(source).not.toContain('CommonModule');
    });

    it('soporta cierre por botón, backdrop, Escape y cálculo de sizeClass', () => {
      const envInjector = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const modal = runInInjectionContext(envInjector, () => new ModalDialogComponent());
      const closedSpy = vi.fn();
      modal.closed.subscribe(closedSpy);

      modal.visible.set(true);
      expect(modal.sizeClass()).toBe('max-w-lg');
      for (const [sz, expected] of [
        ['sm', 'max-w-md'],
        ['md', 'max-w-lg'],
        ['lg', 'max-w-2xl'],
        ['xl', 'max-w-3xl'],
        ['2xl', 'max-w-4xl'],
        ['unknown', 'max-w-lg'],
      ] as const) {
        (modal as unknown as { size: ReturnType<typeof signal<any>> }).size = signal(sz);
        expect(modal.sizeClass()).toBe(expected);
      }

      modal.onEscapeKey();
      expect(modal.visible()).toBe(false);
      expect(closedSpy).toHaveBeenCalledTimes(1);

      modal.visible.set(true);
      modal.onBackdropClick({} as MouseEvent);
      expect(modal.visible()).toBe(false);
      expect(closedSpy).toHaveBeenCalledTimes(2);
      envInjector.destroy();

      const modalReactClosed = renderToString(
        React.createElement(ModalDialog, { isOpen: false, onClose: () => undefined, title: 'T', children: 'Body' }),
      );
      expect(modalReactClosed).toBe('');
      const modalReactOpen = renderToString(
        React.createElement(
          ModalDialog,
          { isOpen: true, onClose: () => undefined, title: 'Confirmar', subtitle: 'Sub', size: 'lg', footer: 'Pie', children: 'Cuerpo' },
        ),
      );
      expect(modalReactOpen).toContain('max-h-modal');
      expect(modalReactOpen).toContain('role="dialog"');
      expect(modalReactOpen).not.toContain('max-h-[90vh]');
    });
  });

  describe('BadgeStatusComponent (SRT-BDG-01)', () => {
    it('usa exclusivamente tokens sobrios SRT (pistachio, gold, red-400, muted/snow) sin bg-amber-500 ni bg-red-500', () => {
      const makeBadge = (status?: 'success' | 'warning' | 'error' | 'neutral') => {
        const envInjector = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
        const badge = runInInjectionContext(envInjector, () => new BadgeStatusComponent());
        (badge as unknown as { label: ReturnType<typeof signal<string>> }).label = signal('Estado');
        if (status) {
          (badge as unknown as { status: ReturnType<typeof signal<'success' | 'warning' | 'error' | 'neutral'>> }).status = signal(status);
        }
        return { badge, envInjector };
      };

      const bSuccess = makeBadge();
      expect(bSuccess.badge.dotClass()).toBe('bg-pistachio');
      expect(bSuccess.badge.textClass()).toBe('text-pistachio');
      bSuccess.envInjector.destroy();

      const bWarning = makeBadge('warning');
      expect(bWarning.badge.dotClass()).toBe('bg-gold');
      expect(bWarning.badge.textClass()).toBe('text-gold');
      bWarning.envInjector.destroy();

      const bError = makeBadge('error');
      expect(bError.badge.dotClass()).toBe('bg-red-400');
      expect(bError.badge.textClass()).toBe('text-red-400');
      bError.envInjector.destroy();

      const bNeutral = makeBadge('neutral');
      expect(bNeutral.badge.dotClass()).toBe('bg-muted');
      expect(bNeutral.badge.textClass()).toBe('text-snow');
      bNeutral.envInjector.destroy();

      const badgeReact = renderToString(
        React.createElement(BadgeStatus, { label: 'Umbral 80%', status: 'warning' }),
      );
      expect(badgeReact).toContain('bg-gold');
      expect(badgeReact).toContain('text-gold');
      expect(badgeReact).not.toContain('amber-500');
    });
  });

  describe('MetricCardComponent (SRT-CRD-01)', () => {
    it('soporta ancho responsive (w-full), trendDirection, accent SRT y proyección <ng-content>', () => {
      const source = fs.readFileSync(
        path.join(libraryDir, 'metric-card/angular/metric-card.component.ts'),
        'utf8',
      );
      expect(source).toContain('w-full');
      expect(source).not.toContain('w-56');
      expect(source).toContain('<ng-content></ng-content>');

      const env1 = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const card1 = runInInjectionContext(env1, () => new MetricCardComponent());
      (card1 as unknown as { label: ReturnType<typeof signal<string>> }).label = signal('MRR');
      (card1 as unknown as { value: ReturnType<typeof signal<string>> }).value = signal('14.850 €');
      expect(card1.trendPrefix()).toBe('↑');
      expect(card1.trendColorClass()).toBe('text-pistachio');
      env1.destroy();

      const env2 = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const card2 = runInInjectionContext(env2, () => new MetricCardComponent());
      (card2 as unknown as { trendDirection: ReturnType<typeof signal<'up' | 'down' | 'neutral'>> }).trendDirection = signal('down');
      (card2 as unknown as { accent: ReturnType<typeof signal<'pistachio' | 'gold' | 'snow' | 'danger' | 'muted'>> }).accent = signal('gold');
      expect(card2.trendPrefix()).toBe('↓');
      expect(card2.trendColorClass()).toBe('text-gold');
      env2.destroy();

      for (const [dir, prefix] of [
        ['up', '↑'],
        ['down', '↓'],
        ['neutral', '•'],
      ] as const) {
        const env = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
        const c = runInInjectionContext(env, () => new MetricCardComponent());
        (c as unknown as { trendDirection: ReturnType<typeof signal<'up' | 'down' | 'neutral'>> }).trendDirection = signal(dir);
        expect(c.trendPrefix()).toBe(prefix);
        env.destroy();
      }

      for (const [acc, cls] of [
        ['pistachio', 'text-pistachio'],
        ['gold', 'text-gold'],
        ['snow', 'text-snow'],
        ['danger', 'text-red-400'],
        ['muted', 'text-muted'],
      ] as const) {
        const env = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
        const c = runInInjectionContext(env, () => new MetricCardComponent());
        (c as unknown as { accent: ReturnType<typeof signal<'pistachio' | 'gold' | 'snow' | 'danger' | 'muted'>> }).accent = signal(acc);
        expect(c.trendColorClass()).toBe(cls);
        env.destroy();
      }

      const metricReact = renderToString(
        React.createElement(MetricCard, { label: 'MRR', value: '14.850 €', trend: '+12%' }),
      );
      expect(metricReact).toContain('14.850 €');
      expect(metricReact).toContain('text-pistachio');
    });
  });

  describe('BentoCardComponent (SRT-CRD-02)', () => {
    it('soporta ancho responsive (w-full), descripción opcional y proyección <ng-content> adicional', () => {
      const source = fs.readFileSync(
        path.join(libraryDir, 'bento-grid-card/angular/bento-grid-card.component.ts'),
        'utf8',
      );
      expect(source).toContain('w-full');
      expect(source).not.toContain('w-64');
      expect(source).toContain('<ng-content></ng-content>');
      expect(source).toContain('<ng-content select="[icon]"></ng-content>');

      const envInjector = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const bento = runInInjectionContext(envInjector, () => new BentoCardComponent());
      (bento as unknown as { title: ReturnType<typeof signal<string>> }).title = signal('Resumen Fiscal');
      expect(bento.description()).toBe('');
      envInjector.destroy();

      const bentoReact = renderToString(
        React.createElement(BentoGridCard, { title: 'Seguridad', description: 'SHA-256' }),
      );
      expect(bentoReact).toContain('Seguridad');
      expect(bentoReact).toContain('SHA-256');
    });
  });

  describe('Navigation Switchers & CommandK', () => {
    it('instancia CommandKTriggerComponent, RoleViewSwitcherComponent y WorkspaceSwitcherComponent limpiamente', () => {
      const contains = (node: unknown) => node === 'inside';
      const envInjector = createEnvironmentInjector(
        [{ provide: ElementRef, useValue: new ElementRef({ contains }) }],
        null as unknown as EnvironmentInjector,
      );

      const cmd = runInInjectionContext(envInjector, () => new CommandKTriggerComponent());
      const openSpy = vi.fn();
      cmd.onOpen.subscribe(openSpy);
      cmd.onOpen.emit();
      expect(openSpy).toHaveBeenCalledTimes(1);

      const role = runInInjectionContext(envInjector, () => new RoleViewSwitcherComponent());
      const roleSpy = vi.fn();
      role.onPerspectiveChange.subscribe(roleSpy);
      role.select('USER_AUTONOMO');
      expect(roleSpy).toHaveBeenCalledWith('USER_AUTONOMO');
      expect(role.isOpen()).toBe(false);

      const ws = runInInjectionContext(envInjector, () => new WorkspaceSwitcherComponent());
      const wsSpy = vi.fn();
      ws.onSelect.subscribe(wsSpy);
      ws.selectWorkspace({ id: 'filial-de', name: 'Synthex GmbH (Alemania)' });
      expect(wsSpy).toHaveBeenCalledWith({ id: 'filial-de', name: 'Synthex GmbH (Alemania)' });
      expect(ws.isOpen()).toBe(false);

      envInjector.destroy();
    });
  });

  describe('WorkspaceSwitcherComponent (SRT-SWT-01)', () => {
    it('usa inject(ElementRef), @HostListener click-outside/Escape, fullWidth, proyección [footer] y tokens SRT puros', () => {
      const source = fs.readFileSync(
        path.join(libraryDir, 'workspace-switcher/angular/workspace-switcher.component.ts'),
        'utf8',
      );
      expect(source).toContain('inject(ElementRef)');
      expect(source).not.toMatch(/constructor\s*\(\s*private\s+hostEl/);
      expect(source).not.toContain('CommonModule');
      expect(source).toContain("@HostListener('document:click', ['$event'])");
      expect(source).toContain("@HostListener('document:keydown.escape')");
      expect(source).toContain('fullWidth = input<boolean>(false)');
      expect(source).toContain('<ng-content select="[footer]"></ng-content>');
      expect(source).toContain('border-t border-slateBorder');
      expect(source).toContain('justify-between');
      expect(source).toContain('text-snow');

      const contains = (node: unknown) => node === 'inside';
      const envInjector = createEnvironmentInjector(
        [{ provide: ElementRef, useValue: new ElementRef({ contains }) }],
        null as unknown as EnvironmentInjector,
      );
      const ws = runInInjectionContext(envInjector, () => new WorkspaceSwitcherComponent());

      expect(ws.fullWidth()).toBe(false);
      (ws as unknown as { fullWidth: ReturnType<typeof signal<boolean>> }).fullWidth = signal(true);
      expect(ws.fullWidth()).toBe(true);

      // Apertura y cierre por click outside
      ws.toggle();
      expect(ws.isOpen()).toBe(true);
      ws.onClickOutside({ target: 'inside' } as unknown as MouseEvent);
      expect(ws.isOpen()).toBe(true);
      ws.onClickOutside({ target: 'outside' } as unknown as MouseEvent);
      expect(ws.isOpen()).toBe(false);

      // Apertura y cierre por Escape
      ws.toggle();
      expect(ws.isOpen()).toBe(true);
      ws.onEscapeKey();
      expect(ws.isOpen()).toBe(false);

      // Emisión de selectWorkspace y cierre automático
      const wsSpy = vi.fn();
      ws.onSelect.subscribe(wsSpy);
      ws.toggle();
      expect(ws.isOpen()).toBe(true);
      ws.selectWorkspace({ id: 'filial-de', name: 'Synthex GmbH (Alemania)' });
      expect(wsSpy).toHaveBeenCalledWith({ id: 'filial-de', name: 'Synthex GmbH (Alemania)' });
      expect(ws.isOpen()).toBe(false);

      envInjector.destroy();

      // Verificación React SSR para fullWidth y tokens SRT
      const reactCompact = renderToString(React.createElement(WorkspaceSwitcher));
      expect(reactCompact).toContain('inline-block');
      expect(reactCompact).toContain('text-snow');

      const reactFull = renderToString(
        React.createElement(WorkspaceSwitcher, {
          fullWidth: true,
          footer: React.createElement('button', { type: 'button' }, 'Crear empresa'),
        }),
      );
      expect(reactFull).toContain('w-full');
      expect(reactFull).toContain('justify-between');
      expect(reactFull).not.toContain('inline-block');
    });
  });

  describe('Promoted Primitives: CommandPaletteModal, SmoothAccordion & SlidingPillTabs', () => {
    it('instancia y valida CommandPaletteModalComponent (SRT-CMD-02) y CommandPaletteModal React', () => {
      const envInjector = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const comp = runInInjectionContext(envInjector, () => new CommandPaletteModalComponent());
      const closedSpy = vi.fn();
      comp.closed.subscribe(closedSpy);

      comp.visible.set(true);
      comp.query.set('hash');
      expect(comp.filteredItems().length).toBe(1);
      comp.onEscapeKey();
      expect(comp.visible()).toBe(false);
      expect(closedSpy).toHaveBeenCalledTimes(1);
      envInjector.destroy();

      const closedHtml = renderToString(
        React.createElement(CommandPaletteModal, { isOpen: false, onClose: () => undefined }),
      );
      expect(closedHtml).toBe('');

      const openHtml = renderToString(
        React.createElement(CommandPaletteModal, { isOpen: true, onClose: () => undefined }),
      );
      expect(openHtml).toContain('role="dialog"');
      expect(openHtml).toContain('max-h-palette');
    });

    it('instancia y valida SmoothAccordionComponent (SRT-ACC-01) y SmoothAccordion React', () => {
      const envInjector = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const comp = runInInjectionContext(envInjector, () => new SmoothAccordionComponent());
      expect(comp.isOpen(0)).toBe(true);
      comp.toggle(0);
      expect(comp.isOpen(0)).toBe(false);
      comp.toggle(1);
      expect(comp.isOpen(1)).toBe(true);
      envInjector.destroy();

      const html = renderToString(
        React.createElement(SmoothAccordion, {
          items: [{ title: 'Pregunta 1', content: 'Respuesta 1', defaultOpen: true }],
        }),
      );
      expect(html).toContain('Pregunta 1');
      expect(html).toContain('Respuesta 1');
    });

    it('instancia y valida SlidingPillTabsComponent (SRT-TAB-01) y SlidingPillTabs React', () => {
      const envInjector = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const comp = runInInjectionContext(envInjector, () => new SlidingPillTabsComponent());
      const tabSpy = vi.fn();
      comp.tabChange.subscribe(tabSpy);
      comp.selectTab('cybersecurity');
      expect(comp.activeTabId()).toBe('cybersecurity');
      expect(tabSpy).toHaveBeenCalledWith('cybersecurity');
      envInjector.destroy();

      const html = renderToString(
        React.createElement(SlidingPillTabs, {
          tabs: [
            { id: 'eng', label: 'Ingeniería' },
            { id: 'sec', label: 'Ciberseguridad' },
          ],
          activeId: 'eng',
        }),
      );
      expect(html).toContain('role="tablist"');
      expect(html).toContain('Ingeniería');
    });
  });
});
