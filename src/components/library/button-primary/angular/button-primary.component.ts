import { Component, ChangeDetectionStrategy, computed, input, output } from '@angular/core';

@Component({
  selector: 'st-button-primary',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      (click)="onClick.emit($event)"
      class="bg-pistachio text-charcoal hover:bg-pistachio-hover disabled:opacity-50 disabled:cursor-not-allowed min-h-btn-secondary px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-base shadow-sm active:scale-95 inline-flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
      [class]="themeClass()"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonPrimaryComponent {
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  theme = input<'dark' | 'light'>('dark');
  onClick = output<MouseEvent>();

  themeClass = computed(() =>
    this.theme() === 'light'
      ? 'border border-borderLightStrong focus-visible:ring-pistachio-ink/40'
      : '',
  );
}
