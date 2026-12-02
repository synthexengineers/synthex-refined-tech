import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createEnvironmentInjector, EnvironmentInjector, runInInjectionContext, signal } from '@angular/core';
import { parseTemplate } from '@angular/compiler';
import { describe, expect, it, vi } from 'vitest';

import registry from '../registry/components.json';
import { PricingCard } from '../src/components/library/pricing-card/react/PricingCard';
import { SolutionBentoCard } from '../src/components/library/solution-bento-card/react/SolutionBentoCard';
import { ProcessStepCard } from '../src/components/library/process-step-card/react/ProcessStepCard';
import { HelpTooltip } from '../src/components/library/help-tooltip/react/HelpTooltip';
import { WavyUnderlineHeading } from '../src/components/library/wavy-underline-heading/react/WavyUnderlineHeading';
import { SlidingPillTabs } from '../src/components/library/sliding-pill-tabs/react/SlidingPillTabs';
import { SmoothAccordion } from '../src/components/library/smooth-accordion/react/SmoothAccordion';

import { PricingCardComponent } from '../src/components/library/pricing-card/angular/pricing-card.component';
import { SolutionBentoCardComponent } from '../src/components/library/solution-bento-card/angular/solution-bento-card.component';
import { ProcessStepCardComponent } from '../src/components/library/process-step-card/angular/process-step-card.component';
import { HelpTooltipComponent } from '../src/components/library/help-tooltip/angular/help-tooltip.component';
import { WavyUnderlineHeadingComponent } from '../src/components/library/wavy-underline-heading/angular/wavy-underline-heading.component';
import { SlidingPillTabsComponent } from '../src/components/library/sliding-pill-tabs/angular/sliding-pill-tabs.component';
import { SmoothAccordionComponent } from '../src/components/library/smooth-accordion/angular/smooth-accordion.component';

const ROOT = path.resolve(__dirname, '..');
const LIB = path.join(ROOT, 'src', 'components', 'library');

describe('SRT v2.1.0 — Dual Editorial Astro/React/Angular, PricingCard (SRT-CRD-08) y FooterBounceCurve Dark', () => {
  describe('1. Nuevo componente PricingCard (SRT-CRD-08)', () => {
    it('está registrado en registry/components.json v2.1.0 con todos los frameworks y exportado en barriles', async () => {
      expect(registry.version).toBe('2.1.0');
      const entry = registry.components.find((c) => c.slug === 'pricing-card');
      expect(entry).toBeDefined();
      expect(entry?.id).toBe('SRT-CRD-08');
      expect(entry?.frameworks.angular?.available).toBe(true);
      expect(entry?.frameworks.react?.available).toBe(true);
      expect(entry?.frameworks.astro?.available).toBe(true);
      expect(entry?.frameworks.html?.available).toBe(true);

      const ngBarrel = fs.readFileSync(path.join(LIB, 'angular/index.ts'), 'utf8');
      const reactBarrel = fs.readFileSync(path.join(LIB, 'react/index.ts'), 'utf8');
      const astroBarrel = fs.readFileSync(path.join(LIB, 'astro/index.ts'), 'utf8');
      expect(ngBarrel).toContain('pricing-card/angular/pricing-card.component');
      expect(reactBarrel).toContain('pricing-card/react/PricingCard');
      expect(astroBarrel).toContain('PricingCard');
    });

    it('renderiza React SSR en dark/light y featured true/false sin #2D4A0A ni #CCF586', () => {
      const darkHtml = renderToString(
        React.createElement(PricingCard, {
          title: 'Auditoría Web y API',
          price: '2.400 €',
          priceSuffix: '+ IVA',
          features: ['Alcance cerrado', 'Retesting 30 días'],
          ctaText: 'Solicitar auditoría',
        }),
      );
      expect(darkHtml).toContain('bg-slateSurface/80');
      expect(darkHtml).toContain('bg-charcoal border-slateBorder');
      expect(darkHtml).toContain('2.400 €');

      const lightFeaturedHtml = renderToString(
        React.createElement(PricingCard, {
          title: 'Bolsa 40 horas',
          badge: '40 horas',
          secondaryMeta: '6 meses',
          price: '1.700 €',
          priceSuffix: '+ IVA',
          priceNote: '42,50 € / hora',
          features: ['Respuesta < 24h'],
          featured: true,
          featuredLabel: 'Recomendado',
          theme: 'light',
          ctaText: 'Solicitar bolsa',
        }),
      );
      expect(lightFeaturedHtml).toContain('bg-surfaceLight');
      expect(lightFeaturedHtml).toContain('border-charcoal');
      expect(lightFeaturedHtml).toContain('bg-surfaceLightMuted');
      expect(lightFeaturedHtml).toContain('text-status-success-light');
      expect(lightFeaturedHtml).toContain('Recomendado');
      expect(lightFeaturedHtml).not.toContain('pistachio-ink');
      expect(lightFeaturedHtml).not.toContain('#2D4A0A');
      expect(lightFeaturedHtml).not.toContain('#CCF586');
    });

    it('instancia PricingCardComponent en Angular 22 con template válido y emite onCtaClick', () => {
      const ngSource = fs.readFileSync(
        path.join(LIB, 'pricing-card/angular/pricing-card.component.ts'),
        'utf8',
      );
      const templateMatch = ngSource.match(/template:\s*`([\s\S]*?)`,?\s*\n\s*\}\)/);
      expect(templateMatch).not.toBeNull();
      const parsed = parseTemplate(templateMatch![1], 'pricing-card.component.ts');
      expect(parsed.errors ?? []).toEqual([]);
      expect(ngSource).not.toContain('CommonModule');

      const envInjector = createEnvironmentInjector([], null as unknown as EnvironmentInjector);
      const compDark = runInInjectionContext(envInjector, () => new PricingCardComponent());
      expect(compDark.cardClass()).toContain('bg-slateSurface/80');

      const compLight = runInInjectionContext(envInjector, () => new PricingCardComponent());
      (compLight as unknown as { theme: ReturnType<typeof signal<'dark' | 'light'>> }).theme = signal('light');
      (compLight as unknown as { featured: ReturnType<typeof signal<boolean>> }).featured = signal(true);
      expect(compLight.cardClass()).toContain('bg-surfaceLight');
      expect(compLight.cardClass()).toContain('border-charcoal');
      expect(compLight.ctaClass()).toContain('bg-charcoal');

      const clickSpy = vi.fn();
      compLight.onCtaClick.subscribe(clickSpy);
      compLight.onCtaClick.emit();
      expect(clickSpy).toHaveBeenCalledTimes(1);
      envInjector.destroy();
    });
  });

  describe('2. Soporte Dual Editorial (theme="dark" | "light") en componentes existentes sin #2D4A0A', () => {
    it('React SSR aplica clases Light Editorial oficiales en SolutionBentoCard, ProcessStepCard, HelpTooltip y WavyUnderlineHeading', () => {
      const solHtml = renderToString(
        React.createElement(SolutionBentoCard, {
          title: 'Ingeniería',
          description: 'Software a medida',
          badge: 'Pilar 1',
          bulletPoints: ['Clean Architecture'],
          theme: 'light',
        }),
      );
      expect(solHtml).toContain('bg-surfaceLight');
      expect(solHtml).toContain('text-inkLight');
      expect(solHtml).not.toContain('pistachio-ink');

      const stepHtml = renderToString(
        React.createElement(ProcessStepCard, {
          stepNumber: '01',
          title: 'Diagnóstico',
          description: 'Alcance cerrado',
          badge: 'Presupuesto cerrado',
          theme: 'light',
        }),
      );
      expect(stepHtml).toContain('bg-surfaceLight');
      expect(stepHtml).toContain('bg-pistachio-tint');
      expect(stepHtml).not.toContain('pistachio-ink');

      const tipHtml = renderToString(
        React.createElement(HelpTooltip, {
          text: 'Reglas de compromiso',
          theme: 'light',
        }),
      );
      expect(tipHtml).toContain('bg-surfaceLightMuted');
      expect(tipHtml).toContain('text-inkLight');

      const wavyHtml = renderToString(
        React.createElement(WavyUnderlineHeading, {
          prefixText: 'Servicios',
          highlightText: 'claros.',
          theme: 'light',
        }),
      );
      expect(wavyHtml).toContain('bg-canvasLight');
      expect(wavyHtml).toContain('stroke="#111111"');
    });

    it('SlidingPillTabs y SmoothAccordion en modo light usan alto contraste carbón/pistacho sin pistachio-ink', () => {
      const tabsHtml = renderToString(
        React.createElement(SlidingPillTabs, {
          tabs: [{ id: 'a', label: 'Ingeniería' }],
          activeId: 'a',
          theme: 'light',
        }),
      );
      expect(tabsHtml).toContain('bg-charcoal');
      expect(tabsHtml).toContain('text-pistachio');
      expect(tabsHtml).not.toContain('pistachio-ink');

      const accHtml = renderToString(
        React.createElement(SmoothAccordion, {
          items: [{ title: 'Pregunta', content: 'Respuesta', defaultOpen: true }],
          theme: 'light',
        }),
      );
      expect(accHtml).toContain('bg-surfaceLight');
      expect(accHtml).toContain('bg-charcoal border-charcoal');
      expect(accHtml).not.toContain('pistachio-ink');
    });

    it('Angular signals calculan variantes light limpias en SolutionBentoCard, ProcessStepCard, HelpTooltip, WavyUnderlineHeading, SlidingPillTabs y SmoothAccordion', () => {
      const envInjector = createEnvironmentInjector([], null as unknown as EnvironmentInjector);

      const sol = runInInjectionContext(envInjector, () => new SolutionBentoCardComponent());
      (sol as unknown as { theme: ReturnType<typeof signal<'dark' | 'light'>> }).theme = signal('light');
      expect(sol.cardClass()).toContain('bg-surfaceLight');
      expect(sol.titleClass()).toBe('text-inkLight');

      const step = runInInjectionContext(envInjector, () => new ProcessStepCardComponent());
      (step as unknown as { theme: ReturnType<typeof signal<'dark' | 'light'>> }).theme = signal('light');
      expect(step.cardClass()).toContain('bg-surfaceLight');
      expect(step.numClass()).toBe('text-inkLight');

      const tip = runInInjectionContext(envInjector, () => new HelpTooltipComponent());
      (tip as unknown as { theme: ReturnType<typeof signal<'dark' | 'light'>> }).theme = signal('light');
      expect(tip.triggerClass()).toContain('bg-surfaceLightMuted');

      const wavySource = fs.readFileSync(
        path.join(LIB, 'wavy-underline-heading/angular/wavy-underline-heading.component.ts'),
        'utf8',
      );
      expect(WavyUnderlineHeadingComponent).toBeDefined();
      const wavyTplMatch = wavySource.match(/template:\s*`([\s\S]*?)`,?\s*\n\s*\}\)/);
      expect(wavyTplMatch).not.toBeNull();
      expect(parseTemplate(wavyTplMatch![1], 'wavy-underline-heading.component.ts').errors ?? []).toEqual([]);
      expect(wavySource).toContain("theme = input<'dark' | 'light'>('dark')");
      expect(wavySource).toContain("this.theme() === 'light' ? '#111111' : '#E0F9B5'");
      expect(wavySource).toContain('bg-canvasLight border-borderLight');

      const tabs = runInInjectionContext(envInjector, () => new SlidingPillTabsComponent());
      (tabs as unknown as { theme: ReturnType<typeof signal<'dark' | 'light'>> }).theme = signal('light');
      expect(tabs.tabButtonClass('engineering')).toContain('bg-charcoal text-pistachio');
      expect(tabs.tabButtonClass('engineering')).not.toContain('pistachio-ink');

      const acc = runInInjectionContext(envInjector, () => new SmoothAccordionComponent());
      (acc as unknown as { theme: ReturnType<typeof signal<'dark' | 'light'>> }).theme = signal('light');
      expect(acc.titleColorClass(true)).toBe('text-inkLight');
      expect(acc.badgeCircleClass(true)).toContain('bg-charcoal');

      envInjector.destroy();
    });

    it('los componentes Astro exponen theme="dark" | "light" y FooterBounceCurve soporta variant dark + borde recto iOS', () => {
      const astroChecks = [
        'solution-bento-card/astro/SolutionBentoCard.astro',
        'process-step-card/astro/ProcessStepCard.astro',
        'help-tooltip/astro/HelpTooltip.astro',
        'wavy-underline-heading/astro/WavyUnderlineHeading.astro',
        'pricing-card/astro/PricingCard.astro',
      ];
      for (const rel of astroChecks) {
        const content = fs.readFileSync(path.join(LIB, rel), 'utf8');
        expect(content, rel).toContain("theme?: 'dark' | 'light'");
        expect(content, rel).not.toContain('pistachio-ink');
        expect(content, rel).not.toContain('#2D4A0A');
      }

      const bounceContent = fs.readFileSync(
        path.join(LIB, 'gsap-footer-bounce/astro/FooterBounceCurve.astro'),
        'utf8',
      );
      expect(bounceContent).toContain("variant?: 'pistachio' | 'dark'");
      expect(bounceContent).toContain("variant === 'dark' ? '#111111'");
      expect(bounceContent).toContain('fill={resolvedFill}');
      expect(bounceContent).toContain('M 0,0 Q 720,0 1440,0 L 1440,1000 L 0,1000 Z');
    });
  });
});
