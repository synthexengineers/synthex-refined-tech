import { Component, ChangeDetectionStrategy, model, input } from '@angular/core';

@Component({
  selector: 'st-toggle-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="inline-flex items-center gap-2 cursor-pointer font-sans">
      <input
        type="checkbox"
        [checked]="checked()"
        (change)="checked.set($any($event.target).checked)"
        class="sr-only peer"
      >
      <div class="w-8 h-4 bg-[#2A2A2A] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#111111] after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#E0F9B5] relative"></div>
      @if (label()) {
        <span class="text-xs text-white font-medium">{{ label() }}</span>
      }
    </label>
  `,
})
export class ToggleSwitchComponent {
  label = input<string>('');
  checked = model<boolean>(false);
}
