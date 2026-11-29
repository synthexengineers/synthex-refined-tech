import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-bento-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-5 rounded-2xl bg-slateSurface-card border border-slateBorder hover:border-pistachio/40 transition-all flex flex-col gap-2 w-full min-w-0 font-sans">
      <div class="flex items-center justify-between gap-2">
        <div class="w-7 h-7 rounded-lg bg-pistachio/10 border border-pistachio/20 flex items-center justify-center text-pistachio shrink-0">
          <ng-content select="[icon]"></ng-content>
        </div>
        @if (badge()) {
          <span class="px-2 py-0.5 rounded-full bg-charcoal-surface border border-slateBorder text-xs font-mono text-pistachio">
            {{ badge() }}
          </span>
        }
        <ng-content select="[actions]"></ng-content>
      </div>
      <h4 class="text-sm font-semibold text-white">{{ title() }}</h4>
      @if (description()) {
        <p class="text-xs text-muted leading-relaxed">{{ description() }}</p>
      }
      <ng-content></ng-content>
    </div>
  `,
})
export class BentoCardComponent {
  title = input.required<string>();
  description = input<string>('');
  badge = input<string>('');
}
