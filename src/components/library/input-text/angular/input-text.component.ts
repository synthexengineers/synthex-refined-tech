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
      class="bg-[#111111] border border-[#2A2A2A] focus:border-[#E0F9B5] focus:outline-none focus:ring-1 focus:ring-[#E0F9B5] text-white px-3 py-1.5 rounded-md text-xs font-mono transition-all w-48 placeholder-[#8E8E93] disabled:opacity-50"
    />
  `,
})
export class InputTextComponent {
  placeholder = input<string>('');
  disabled = input<boolean>(false);
  value = model<string>('');
}
