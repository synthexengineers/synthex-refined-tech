import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

@Component({
  selector: 'st-help-tooltip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative inline-flex items-center group/tooltip font-sans select-none">
      <button
        type="button"
        class="w-5 h-5 rounded-full border flex items-center justify-center text-xs font-mono transition-colors cursor-help focus-visible:outline-none focus-visible:ring-2"
        [class]="triggerClass()"
        [attr.aria-label]="ariaLabel() || text()"
      >
        ?
      </button>

      <div
        class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-xl bg-charcoal border border-slateBorder shadow-2xl text-xs text-white/90 whitespace-normal w-56 text-center opacity-0 scale-95 pointer-events-none group-hover/tooltip:opacity-100 group-hover/tooltip:scale-100 group-focus-within/tooltip:opacity-100 group-focus-within/tooltip:scale-100 transition-opacity duration-200 ease-out motion-reduce:transition-none z-50 origin-bottom"
        role="tooltip"
      >
        @if (title()) {
          <div class="flex items-center justify-center gap-1.5 mb-1 text-pistachio font-semibold font-mono text-xs">
            <span class="w-1.5 h-1.5 rounded-full bg-pistachio"></span>
            <span>{{ title() }}</span>
          </div>
        }
        <p class="text-xs text-muted leading-relaxed">
          {{ text() }}
        </p>
        <div class="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-charcoal border-r border-b border-slateBorder rotate-45"></div>
      </div>
    </div>
  `,
})
export class HelpTooltipComponent {
  text = input.required<string>();
  title = input<string>('Información');
  ariaLabel = input<string>('');
  theme = input<'dark' | 'light'>('dark');

  triggerClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLightMuted hover:bg-charcoal text-inkLight hover:text-pistachio border-borderLightStrong hover:border-charcoal focus-visible:ring-charcoal/40'
      : 'bg-slateSurface border-slateBorder text-muted hover:text-pistachio hover:border-pistachio/50 focus-visible:ring-pistachio/60 focus-visible:border-pistachio',
  );
}
