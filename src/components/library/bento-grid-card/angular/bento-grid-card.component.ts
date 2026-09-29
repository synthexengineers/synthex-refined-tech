import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-bento-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-5 rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#E0F9B5]/40 transition-all flex flex-col gap-2 w-64 font-sans">
      <div class="w-7 h-7 rounded-lg bg-[#E0F9B5]/10 border border-[#E0F9B5]/20 flex items-center justify-center text-[#E0F9B5]">
        <ng-content select="[icon]"></ng-content>
      </div>
      <h4 class="text-xs font-semibold text-white">{{ title() }}</h4>
      <p class="text-[11px] text-[#8E8E93] leading-relaxed">{{ description() }}</p>
    </div>
  `,
})
export class BentoCardComponent {
  title = input.required<string>();
  description = input.required<string>();
}
