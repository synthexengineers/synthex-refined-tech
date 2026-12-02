import { Component, ChangeDetectionStrategy, computed, input, output } from '@angular/core';

@Component({
  selector: 'st-button-outline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      (click)="onClick.emit($event)"
      class="bg-transparent disabled:opacity-50 disabled:cursor-not-allowed min-h-btn-secondary px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-base shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2"
      [class]="themeClasses()"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonOutlineComponent {
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  theme = input<'dark' | 'light'>('dark');
  onClick = output<MouseEvent>();

  themeClasses = computed(() =>
    this.theme() === 'light'
      ? 'text-pistachio-ink border border-borderLightStrong hover:bg-pistachio-tint hover:border-pistachio-ink focus-visible:ring-pistachio-ink/40'
      : 'text-pistachio border border-pistachio/70 hover:bg-pistachio/10 hover:border-pistachio focus-visible:ring-pistachio/60',
  );
}
