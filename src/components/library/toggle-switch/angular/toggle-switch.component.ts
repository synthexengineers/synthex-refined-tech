import { Component, ChangeDetectionStrategy, computed, input, model } from '@angular/core';

@Component({
  selector: 'st-toggle-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="inline-flex items-center gap-2.5 cursor-pointer font-sans select-none">
      <input
        type="checkbox"
        [checked]="checked()"
        (change)="checked.set($any($event.target).checked)"
        class="sr-only peer"
      >
      <div
        class="w-10 h-5 rounded-full peer peer-checked:after:translate-x-5 after:content-empty after:absolute after:top-0.5 after:left-0.5 after:rounded-full after:h-4 after:w-4 after:transition-transform transition-colors motion-reduce:transition-none peer-focus-visible:ring-2 relative"
        [class]="trackClass()"
      ></div>
      @if (label()) {
        <span class="text-sm font-medium" [class]="labelClass()">{{ label() }}</span>
      }
    </label>
  `,
})
export class ToggleSwitchComponent {
  label = input<string>('');
  theme = input<'dark' | 'light'>('dark');
  checked = model<boolean>(false);

  trackClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-borderLightStrong after:bg-surfaceLight peer-checked:bg-pistachio-ink peer-focus-visible:ring-pistachio-ink/40'
      : 'bg-slateBorder after:bg-charcoal peer-checked:bg-pistachio peer-focus-visible:ring-pistachio/60',
  );

  labelClass = computed(() => (this.theme() === 'light' ? 'text-inkLight' : 'text-white'));
}
