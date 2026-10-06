import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-bento-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-5 rounded-2xl bg-slateSurface-card border border-slateBorder hover:border-pistachio/40 transition-all flex flex-col gap-2 w-64 font-sans">
      <div class="w-7 h-7 rounded-lg bg-pistachio/10 border border-pistachio/20 flex items-center justify-center text-pistachio">
        <ng-content select="[icon]"></ng-content>
      </div>
      <h4 class="text-xs font-semibold text-white">{{ title() }}</h4>
      <p class="text-xs text-muted leading-relaxed">{{ description() }}</p>
    </div>
  `,
})
export class BentoCardComponent {
  title = input.required<string>();
  description = input.required<string>();
}
