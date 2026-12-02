import { Component, ChangeDetectionStrategy, computed, input, model } from '@angular/core';

@Component({
  selector: 'st-input-text',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <input
      type="text"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [value]="value()"
      (input)="value.set($any($event.target).value)"
      class="h-input px-3.5 py-2 rounded-lg text-sm font-mono transition-colors duration-base w-56 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2"
      [class]="themeClasses()"
    />
  `,
})
export class InputTextComponent {
  placeholder = input<string>('');
  disabled = input<boolean>(false);
  theme = input<'dark' | 'light'>('dark');
  value = model<string>('');

  themeClasses = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border border-borderLight text-inkLight placeholder-mutedLight shadow-card-light focus-visible:border-pistachio-ink focus-visible:ring-pistachio-ink/30'
      : 'bg-charcoal border border-slateBorder text-white placeholder-muted shadow-inner focus-visible:border-pistachio focus-visible:ring-pistachio/60',
  );
}
