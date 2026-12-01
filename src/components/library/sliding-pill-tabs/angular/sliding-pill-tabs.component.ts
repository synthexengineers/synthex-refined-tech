import { Component, ChangeDetectionStrategy, input, model, output } from '@angular/core';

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
        class="relative inline-flex items-center p-1.5 rounded-full bg-slateSurface border border-slateBorder shadow-sm shrink-0 font-sans gap-1"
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
            class="relative z-10 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-display font-bold transition-colors duration-200 select-none whitespace-nowrap shrink-0 cursor-pointer"
            [class.bg-pistachio]="activeTabId() === tab.id"
            [class.text-charcoal]="activeTabId() === tab.id"
            [class.text-white]="activeTabId() !== tab.id"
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
  tabChange = output<string>();

  selectTab(id: string): void {
    this.activeTabId.set(id);
    this.tabChange.emit(id);
  }
}
