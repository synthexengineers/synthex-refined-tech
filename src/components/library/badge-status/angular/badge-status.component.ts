import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-badge-status',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-slateSurface text-pistachio border border-slateBorder">
      <span
        class="w-1.5 h-1.5 rounded-full"
        [class.bg-pistachio]="status() === 'success'"
        [class.bg-amber-500]="status() === 'warning'"
        [class.bg-red-500]="status() === 'error'"
        [class.bg-muted]="status() === 'neutral'"
      ></span>
      {{ label() }}
    </span>
  `,
})
export class BadgeStatusComponent {
  label = input.required<string>();
  status = input<'success' | 'warning' | 'error' | 'neutral'>('success');
}
