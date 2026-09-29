import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-badge-status',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-[#1E1E1E] text-[#E0F9B5] border border-[#2A2A2A]">
      <span
        class="w-1.5 h-1.5 rounded-full"
        [class.bg-[#E0F9B5]]="status() === 'success'"
        [class.bg-[#F59E0B]]="status() === 'warning'"
        [class.bg-[#EF4444]]="status() === 'error'"
        [class.bg-[#8E8E93]]="status() === 'neutral'"
      ></span>
      {{ label() }}
    </span>
  `,
})
export class BadgeStatusComponent {
  label = input.required<string>();
  status = input<'success' | 'warning' | 'error' | 'neutral'>('success');
}
