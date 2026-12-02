try {
  await import('@angular/compiler');
} catch {
  // Graceful fallback si el compilador JIT no está disponible
}
import { describe, it, expect } from 'vitest';
import componentsRegistry from '../registry/components.json';

describe('Synthex Refined Tech: Integridad del Registro y Módulos de Librería', () => {
  it('el registro debe contener los componentes canónicos', () => {
    expect(componentsRegistry.components).toBeDefined();
    expect(componentsRegistry.components.length).toBeGreaterThanOrEqual(17);
  });

  it('todos los 17 componentes deben tener disponibles Angular, React y HTML', () => {
    componentsRegistry.components.forEach((c) => {
      expect(c.frameworks, `Componente ${c.slug} debe tener frameworks definidos`).toBeDefined();
      expect(c.frameworks.angular?.available, `Componente ${c.slug} debe tener Angular disponible`).toBe(true);
      expect(c.frameworks.react?.available, `Componente ${c.slug} debe tener React disponible`).toBe(true);
      expect(c.frameworks.html?.available, `Componente ${c.slug} debe tener HTML disponible`).toBe(true);
    });
  });

  it('debe existir el módulo de tokens con la paleta oficial canónica', async () => {
    const tokens = await import('../tokens/index');
    expect(tokens.colors).toBeDefined();
    expect(tokens.colors.charcoal).toBe('#111111');
    expect(tokens.colors.pistachio).toBe('#E0F9B5');
    expect(tokens.colors.pistachioHover).toBe('#D2F29D');
    expect((tokens.colors as Record<string, unknown>).electric).toBeUndefined();
    expect(tokens.colors.canvasLight).toBe('#F7F8F5');
    expect(tokens.colors.surfaceLight).toBe('#FFFFFF');
    expect(tokens.colors.slateSurface).toBe('#1E1E1E');
    expect(tokens.colors.slateBorder).toBe('#2A2A2A');
    expect(tokens.colors.gold).toBe('#D4AF37');
    expect(tokens.colors.snow).toBe('#F4FDE4');
    expect(tokens.colors.muted).toBe('#8E8E93');
  });

  it('debe existir el barril de Angular con los componentes', async () => {
    const angularExports = await import('../src/components/library/angular/index');
    expect(Object.keys(angularExports).length).toBeGreaterThanOrEqual(27);
    expect(angularExports.ButtonPrimaryComponent).toBeDefined();
    expect(angularExports.ButtonSecondaryComponent).toBeDefined();
    expect(angularExports.ButtonOutlineComponent).toBeDefined();
    expect(angularExports.TimerWidgetComponent).toBeDefined();
    expect(angularExports.CommandKTriggerComponent).toBeDefined();
    expect(angularExports.MetricCardComponent).toBeDefined();
    expect(angularExports.BentoCardComponent).toBeDefined();
    expect(angularExports.BadgeStatusComponent).toBeDefined();
    expect(angularExports.InputTextComponent).toBeDefined();
    expect(angularExports.ToggleSwitchComponent).toBeDefined();
    expect(angularExports.ManifestoIconBoxComponent).toBeDefined();
    expect(angularExports.WorkspaceSwitcherComponent).toBeDefined();
    expect(angularExports.TableLedgerRowComponent).toBeDefined();
    expect(angularExports.MagicLinkCardComponent).toBeDefined();
    expect(angularExports.PreloaderComponent).toBeDefined();
    expect(angularExports.FooterBounceComponent).toBeDefined();
    expect(angularExports.MagneticButtonComponent).toBeDefined();
    expect(angularExports.ModalDialogComponent).toBeDefined();
    expect((angularExports as Record<string, unknown>).DropdownSelectComponent).toBeUndefined();
    expect(angularExports.AnimatedDropdownComponent).toBeDefined();
    expect(angularExports.HelpTooltipComponent).toBeDefined();
    expect(angularExports.LanguageSelectorPillComponent).toBeDefined();
    expect(angularExports.LanguageSelectorDropdownComponent).toBeDefined();
    expect(angularExports.ClientTrustCardComponent).toBeDefined();
    expect(angularExports.ProcessStepCardComponent).toBeDefined();
    expect(angularExports.SolutionBentoCardComponent).toBeDefined();
    expect(angularExports.DashboardProgressBarComponent).toBeDefined();
    expect(angularExports.AlertBannerComponent).toBeDefined();
    expect(angularExports.CommandPaletteModalComponent).toBeDefined();
    expect(angularExports.SmoothAccordionComponent).toBeDefined();
    expect(angularExports.SlidingPillTabsComponent).toBeDefined();
  }, 20000);

  it('debe existir el barril de React con los componentes canónicos', async () => {
    const reactExports = await import('../src/components/library/react/index');
    expect(Object.keys(reactExports).length).toBeGreaterThanOrEqual(32);
    expect(reactExports.ButtonPrimary).toBeDefined();
    expect(reactExports.ButtonSecondary).toBeDefined();
    expect(reactExports.ButtonOutline).toBeDefined();
    expect(reactExports.TimerWidget).toBeDefined();
    expect(reactExports.CommandKTrigger).toBeDefined();
    expect(reactExports.MetricCard).toBeDefined();
    expect(reactExports.BentoGridCard).toBeDefined();
    expect(reactExports.BadgeStatus).toBeDefined();
    expect(reactExports.InputText).toBeDefined();
    expect(reactExports.ToggleSwitch).toBeDefined();
    expect(reactExports.ManifestoIconBox).toBeDefined();
    expect(reactExports.WorkspaceSwitcher).toBeDefined();
    expect(reactExports.TableLedgerRow).toBeDefined();
    expect(reactExports.MagicLinkCard).toBeDefined();
    expect(reactExports.Preloader).toBeDefined();
    expect(reactExports.FooterBounce).toBeDefined();
    expect(reactExports.MagneticButton).toBeDefined();
    expect(reactExports.ModalDialog).toBeDefined();
    expect((reactExports as Record<string, unknown>).DropdownSelect).toBeUndefined();
    expect(reactExports.AnimatedDropdown).toBeDefined();
    expect(reactExports.HelpTooltip).toBeDefined();
    expect(reactExports.LanguageSelectorPill).toBeDefined();
    expect(reactExports.LanguageSelectorDropdown).toBeDefined();
    expect(reactExports.ClientTrustCard).toBeDefined();
    expect(reactExports.ProcessStepCard).toBeDefined();
    expect(reactExports.SolutionBentoCard).toBeDefined();
    expect(reactExports.DashboardProgressBar).toBeDefined();
    expect(reactExports.AlertBanner).toBeDefined();
    expect(reactExports.CommandPaletteModal).toBeDefined();
    expect(reactExports.SmoothAccordion).toBeDefined();
    expect(reactExports.SlidingPillTabs).toBeDefined();
  }, 20000);

  it('debe existir el barril de Astro con los componentes canónicos exportados', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const barrelPath = path.resolve(__dirname, '../src/components/library/astro/index.ts');
    expect(fs.existsSync(barrelPath)).toBe(true);
    const content = fs.readFileSync(barrelPath, 'utf8');
    expect(content).toContain('ClientTrustCard');
    expect(content).toContain('CommandKTrigger');
    expect(content).toContain('CommandPaletteModal');
    expect(content).toContain('ManifestoIconBox');
    expect(content).toContain('ProcessStepCard');
    expect(content).toContain('SlidingPillTabs');
    expect(content).toContain('SmoothAccordion');
    expect(content).toContain('SolutionBentoCard');
    expect(content).toContain('HelpTooltip');
    expect(content).toContain('WavyUnderlineHeading');
    expect(content).toContain('LanguageSelectorPill');
    expect(content).toContain('ButtonPrimary');
    expect(content).toContain('Preloader');
    expect(content).toContain('FooterBounceCurve');
  });
});
