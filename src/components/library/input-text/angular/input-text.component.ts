import { Component, ChangeDetectionStrategy, model, input } from '@angular/core';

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
      class="bg-charcoal border border-slateBorder focus:border-pistachio focus:outline-none focus:ring-1 focus:ring-pistachio text-white px-3 py-1.5 rounded-md text-xs font-mono transition-all w-48 placeholder-muted disabled:opacity-50"
    />
  `,
})
export class InputTextComponent {
  placeholder = input<string>('');
  disabled = input<boolean>(false);
  value = model<string>('');
}
