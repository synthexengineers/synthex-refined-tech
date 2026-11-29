import fs from 'node:fs';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import {
  createEnvironmentInjector,
  EnvironmentInjector,
  runInInjectionContext,
  signal,
} from '@angular/core';
import { parseTemplate } from '@angular/compiler';
import { describe, expect, it, vi } from 'vitest';
import {
  calculateUtilizationPercentage,
  clampPercentage,
  getProgressToneClasses,
  resolveProgressTone,
} from '../src/components/library/dashboard-progress-bar/shared/progress-utils';
import { DashboardProgressBarComponent } from '../src/components/library/dashboard-progress-bar/angular/dashboard-progress-bar.component';
import { DashboardProgressBar } from '../src/components/library/dashboard-progress-bar/react/DashboardProgressBar';
import {
  getAlertToneConfig,
  resolveAlertRole,
} from '../src/components/library/alert-banner/shared/alert-tone';
import { AlertBannerComponent } from '../src/components/library/alert-banner/angular/alert-banner.component';
import { AlertBanner } from '../src/components/library/alert-banner/react/AlertBanner';

const libraryDir = path.resolve(__dirname, '../src/components/library');

describe('Dashboard Widgets SYNLED-09 (TDD)', () => {
  describe('1. dashboard-progress-bar (SRT-PRG-01)', () => {
    it('calcula porcentajes, límites [0..100] y tonos SRT sin colores prohibidos', () => {
      expect(calculateUtilizationPercentage(40, 100)).toBe(40);
      expect(calculateUtilizationPercentage(80, 100)).toBe(80);
      expect(calculateUtilizationPercentage(125, 100)).toBe(125);
      expect(calculateUtilizationPercentage(10, 0)).toBe(0);
      expect(calculateUtilizationPercentage(-5, 100)).toBe(0);

      expect(clampPercentage(-10)).toBe(0);
      expect(clampPercentage(Number.NaN)).toBe(0);
      expect(clampPercentage(64.5)).toBe(64.5);
      expect(clampPercentage(135)).toBe(100);

      expect(resolveProgressTone(45)).toBe('normal');
      expect(resolveProgressTone(80)).toBe('warning');
      expect(resolveProgressTone(99)).toBe('warning');
      expect(resolveProgressTone(105)).toBe('exceeded');
      expect(resolveProgressTone(95, { showWarning: false })).toBe('normal');
      expect(resolveProgressTone(75, { showWarning: true, warningThreshold: 70 })).toBe('warning');

      expect(getProgressToneClasses('normal').barClass).toBe('bg-pistachio');
      expect(getProgressToneClasses('warning').barClass).toBe('bg-gold');
      expect(getProgressToneClasses('exceeded').barClass).toBe('bg-red-400');
    });

    it('instancia DashboardProgressBarComponent (Angular) y reacciona a umbrales', () => {
      const env1 = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const comp1 = runInInjectionContext(env1, () => new DashboardProgressBarComponent());
      (comp1 as unknown as { label: ReturnType<typeof signal<string>> }).label = signal('Retainer Mensual');
      (comp1 as unknown as { value: ReturnType<typeof signal<number>> }).value = signal(34);
      (comp1 as unknown as { max: ReturnType<typeof signal<number>> }).max = signal(40);

      expect(comp1.percentage()).toBe(85);
      expect(comp1.barWidthPercent()).toBe(85);
      expect(comp1.tone()).toBe('warning');
      expect(comp1.toneClasses().barClass).toBe('bg-gold');
      expect(comp1.toneClasses().dotClass).toBe('bg-gold');
      env1.destroy();

      const env2 = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const comp2 = runInInjectionContext(env2, () => new DashboardProgressBarComponent());
      (comp2 as unknown as { label: ReturnType<typeof signal<string>> }).label = signal('Retainer Mensual');
      (comp2 as unknown as { value: ReturnType<typeof signal<number>> }).value = signal(34);
      (comp2 as unknown as { max: ReturnType<typeof signal<number>> }).max = signal(40);
      (comp2 as unknown as { showWarning: ReturnType<typeof signal<boolean>> }).showWarning = signal(false);

      expect(comp2.tone()).toBe('normal');
      expect(comp2.toneClasses().barClass).toBe('bg-pistachio');
      env2.destroy();
    });

    it('renderiza DashboardProgressBar (React) con tokens SRT y accesibilidad progressbar', () => {
      const htmlNormal = renderToString(
        <DashboardProgressBar label="Objetivo Trimestral" value={50} max={100} unit="h" />,
      );
      expect(htmlNormal).toContain('role="progressbar"');
      expect(htmlNormal).toContain('aria-valuenow="50"');
      expect(htmlNormal).toContain('bg-pistachio');
      expect(htmlNormal).toContain('50%');

      const htmlWarning = renderToString(
        <DashboardProgressBar
          label="Bolsa de Horas"
          value={85}
          max={100}
          subtitle="34h / 40h consumidas"
        />,
      );
      expect(htmlWarning).toContain('bg-gold');
      expect(htmlWarning).toContain('34h / 40h consumidas');

      const htmlExceeded = renderToString(
        <DashboardProgressBar label="Presupuesto" value={120} max={100} />,
      );
      expect(htmlExceeded).toContain('bg-red-400');
      expect(htmlExceeded).not.toMatch(/\b(?:amber|emerald|blue)-\d+\b/);
      expect(htmlExceeded).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);
    });

    it('valida plantilla Angular, snippet HTML y meta.json de dashboard-progress-bar', () => {
      const angularPath = path.join(
        libraryDir,
        'dashboard-progress-bar/angular/dashboard-progress-bar.component.ts',
      );
      const angularSrc = fs.readFileSync(angularPath, 'utf8');
      const tpl = angularSrc.match(/template:\s*`([\s\S]*?)`,?\s*\n\s*\}\)/)?.[1] ?? '';
      expect(parseTemplate(tpl, angularPath).errors ?? []).toEqual([]);
      expect(angularSrc).not.toMatch(/\b(?:amber|emerald|blue)-\d+\b/);
      expect(angularSrc).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);

      const htmlSnippet = fs.readFileSync(
        path.join(libraryDir, 'dashboard-progress-bar/html/snippet.html'),
        'utf8',
      );
      expect(htmlSnippet).toContain('role="progressbar"');
      expect(htmlSnippet).not.toMatch(/\b(?:amber|emerald|blue)-\d+\b/);
      expect(htmlSnippet).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);

      const meta = JSON.parse(
        fs.readFileSync(path.join(libraryDir, 'dashboard-progress-bar/meta.json'), 'utf8'),
      );
      expect(meta.id).toBe('SRT-PRG-01');
      expect(meta.slug).toBe('dashboard-progress-bar');
      expect(meta.category).toBe('data-display');
    });
  });

  describe('2. alert-banner (SRT-ALT-01)', () => {
    it('resuelve variantes sobrias SRT con micro-dot y role accesible', () => {
      expect(getAlertToneConfig('success').dotClass).toBe('bg-pistachio');
      expect(getAlertToneConfig('warning').dotClass).toBe('bg-gold');
      expect(getAlertToneConfig('danger').dotClass).toBe('bg-red-400');
      expect(getAlertToneConfig('info').dotClass).toBe('bg-snow');
      expect(getAlertToneConfig('unknown' as any).dotClass).toBe('bg-snow');

      expect(resolveAlertRole('info')).toBe('status');
      expect(resolveAlertRole('success')).toBe('status');
      expect(resolveAlertRole('warning')).toBe('alert');
      expect(resolveAlertRole('danger')).toBe('alert');
    });

    it('instancia AlertBannerComponent (Angular) y soporta cierre reactivo', () => {
      const env1 = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const banner1 = runInInjectionContext(env1, () => new AlertBannerComponent());
      expect(banner1.dismissed()).toBe(false);
      expect(banner1.roleAttr()).toBe('status');
      env1.destroy();

      const env2 = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const banner2 = runInInjectionContext(env2, () => new AlertBannerComponent());
      const dismissSpy = vi.fn();
      banner2.onDismiss.subscribe(dismissSpy);
      (banner2 as unknown as { variant: ReturnType<typeof signal<'info' | 'success' | 'warning' | 'danger'>> }).variant = signal('warning');

      expect(banner2.roleAttr()).toBe('alert');
      expect(banner2.toneConfig().dotClass).toBe('bg-gold');

      banner2.dismiss();
      expect(banner2.dismissed()).toBe(true);
      expect(dismissSpy).toHaveBeenCalledTimes(1);
      env2.destroy();
    });

    it('renderiza AlertBanner (React) con contenedor bg-charcoal-surface border-slateBorder text-snow y micro-dot', () => {
      const html = renderToString(
        <AlertBanner
          title="Umbral de bolsa alcanzado"
          message="El proyecto supera el 80% de horas contratadas."
          variant="warning"
          dismissible={true}
        />,
      );

      expect(html).toContain('bg-charcoal-surface');
      expect(html).toContain('border-slateBorder');
      expect(html).toContain('text-snow');
      expect(html).toContain('w-1.5 h-1.5 rounded-full');
      expect(html).toContain('bg-gold');
      expect(html).toContain('role="alert"');
      expect(html).toContain('aria-label="Cerrar alerta"');
      expect(html).not.toMatch(/\b(?:amber|emerald|blue)-\d+\b/);
      expect(html).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);
    });

    it('valida plantilla Angular, snippet HTML y meta.json de alert-banner', () => {
      const angularPath = path.join(
        libraryDir,
        'alert-banner/angular/alert-banner.component.ts',
      );
      const angularSrc = fs.readFileSync(angularPath, 'utf8');
      const tpl = angularSrc.match(/template:\s*`([\s\S]*?)`,?\s*\n\s*\}\)/)?.[1] ?? '';
      expect(parseTemplate(tpl, angularPath).errors ?? []).toEqual([]);
      expect(angularSrc).toContain('bg-charcoal-surface');
      expect(angularSrc).toContain('border-slateBorder');
      expect(angularSrc).toContain('text-snow');
      expect(angularSrc).toContain('w-1.5 h-1.5 rounded-full');
      expect(angularSrc).not.toMatch(/\b(?:amber|emerald|blue)-\d+\b/);
      expect(angularSrc).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);

      const htmlSnippet = fs.readFileSync(
        path.join(libraryDir, 'alert-banner/html/snippet.html'),
        'utf8',
      );
      expect(htmlSnippet).toContain('bg-charcoal-surface');
      expect(htmlSnippet).toContain('border-slateBorder');
      expect(htmlSnippet).toContain('text-snow');
      expect(htmlSnippet).toContain('w-1.5 h-1.5 rounded-full');
      expect(htmlSnippet).not.toMatch(/\b(?:amber|emerald|blue)-\d+\b/);
      expect(htmlSnippet).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);

      const meta = JSON.parse(
        fs.readFileSync(path.join(libraryDir, 'alert-banner/meta.json'), 'utf8'),
      );
      expect(meta.id).toBe('SRT-ALT-01');
      expect(meta.slug).toBe('alert-banner');
      expect(meta.category).toBe('feedback');
    });
  });
});
