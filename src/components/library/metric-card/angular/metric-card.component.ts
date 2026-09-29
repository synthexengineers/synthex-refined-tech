import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-metric-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-4 rounded-xl bg-[#1E1E1E] border border-[#2A2A2A] flex flex-col gap-1 w-56 font-sans">
      <span class="text-[10px] text-[#8E8E93] uppercase font-mono tracking-wider">{{ label() }}</span>
      <span class="text-2xl font-bold text-white font-mono">{{ value() }}</span>
      @if (trend()) {
        <span class="text-[11px] text-[#E0F9B5] font-mono">↑ {{ trend() }}</span>
      }
    </div>
  `,
})
export class MetricCardComponent {
  label = input.required<string>();
  value = input.required<string>();
  trend = input<string>();
}
