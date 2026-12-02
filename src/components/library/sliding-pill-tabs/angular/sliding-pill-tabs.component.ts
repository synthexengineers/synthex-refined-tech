import { Component, ChangeDetectionStrategy, computed, input, model, output } from '@angular/core';

export interface SlidingTabItem {
  id: string;
  label: string;
  controls?: string;
}

@Component({
  selector: 'st-sliding-pill-tabs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative w-full max-w-full overflow-x-auto py-1 text-center">
      <nav
        class="relative inline-flex items-center p-1.5 rounded-full border shadow-sm shrink-0 font-sans gap-1"
        [class]="navThemeClass()"
        role="tablist"
        [attr.aria-label]="ariaLabel()"
      >
        @for (tab of tabs(); track tab.id) {
          <button
            type="button"
            role="tab"
            [attr.aria-controls]="tab.controls || null"
            [attr.aria-selected]="activeTabId() === tab.id"
            (click)="selectTab(tab.id)"
            class="relative z-10 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-display font-bold transition-colors duration-200 select-none whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none"
            [class]="tabButtonClass(tab.id)"
          >
            {{ tab.label }}
          </button>
        }
      </nav>
    </div>
  `,
})
export class SlidingPillTabsComponent {
  tabs = input<SlidingTabItem[]>([
    { id: 'engineering', label: 'Ingeniería' },
    { id: 'cybersecurity', label: 'Ciberseguridad' },
    { id: 'on-demand', label: 'Bajo Demanda' },
  ]);
  activeTabId = model<string>('engineering');
  ariaLabel = input<string>('Navegación de pestañas');
  theme = input<'dark' | 'light'>('dark');
  tabChange = output<string>();

  navThemeClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLightMuted border-borderLight shadow-card-light'
      : 'bg-slateSurface border-slateBorder',
  );

  tabButtonClass(id: string): string {
    const active = this.activeTabId() === id;
    if (this.theme() === 'light') {
      return active
        ? 'bg-pistachio text-charcoal border border-borderLightStrong focus-visible:ring-2 focus-visible:ring-pistachio-ink/40'
        : 'text-mutedLight hover:text-inkLight focus-visible:ring-2 focus-visible:ring-pistachio-ink/40';
    }
    return active
      ? 'bg-pistachio text-charcoal focus-visible:ring-2 focus-visible:ring-pistachio/60'
      : 'text-white hover:text-pistachio focus-visible:ring-2 focus-visible:ring-pistachio/60';
  }

  selectTab(id: string): void {
    this.activeTabId.set(id);
    this.tabChange.emit(id);
  }
}
