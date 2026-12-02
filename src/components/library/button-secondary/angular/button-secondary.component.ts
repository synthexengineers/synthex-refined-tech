import { Component, ChangeDetectionStrategy, computed, input, output } from '@angular/core';

@Component({
  selector: 'st-button-secondary',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      (click)="onClick.emit($event)"
      class="disabled:opacity-50 disabled:cursor-not-allowed min-h-btn-secondary px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-base inline-flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2"
      [class]="themeClasses()"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonSecondaryComponent {
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  theme = input<'dark' | 'light'>('dark');
  onClick = output<MouseEvent>();

  themeClasses = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight text-inkLight border border-borderLight hover:bg-surfaceLightMuted hover:border-borderLightStrong shadow-card-light focus-visible:ring-pistachio-ink/40'
      : 'bg-slateSurface text-white border border-slateBorder hover:bg-slateBorder hover:border-slateBorder-focus shadow-sm focus-visible:ring-pistachio/60',
  );
}
