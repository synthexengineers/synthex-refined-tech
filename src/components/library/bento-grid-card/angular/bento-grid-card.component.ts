import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

@Component({
  selector: 'st-bento-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="p-5 rounded-2xl border transition-colors duration-base flex flex-col gap-2.5 w-full min-w-0 font-sans"
      [class]="cardClass()"
    >
      <div class="flex items-center justify-between gap-2">
        <div
          class="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
          [class]="iconBoxClass()"
        >
          <ng-content select="[icon]"></ng-content>
        </div>
        @if (badge()) {
          <span
            class="px-2.5 py-0.5 rounded-full border text-xs font-mono"
            [class]="badgeClass()"
          >
            {{ badge() }}
          </span>
        }
        <ng-content select="[actions]"></ng-content>
      </div>
      <h4 class="text-sm font-semibold" [class]="titleClass()">{{ title() }}</h4>
      @if (description()) {
        <p class="text-xs leading-relaxed" [class]="descClass()">{{ description() }}</p>
      }
      <ng-content></ng-content>
    </div>
  `,
})
export class BentoCardComponent {
  title = input.required<string>();
  description = input<string>('');
  badge = input<string>('');
  theme = input<'dark' | 'light'>('dark');

  cardClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
      : 'bg-slateSurface-card border-slateBorder hover:border-pistachio/40',
  );
  iconBoxClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-pistachio-tint border-borderLightStrong text-pistachio-ink'
      : 'bg-pistachio/10 border-pistachio/20 text-pistachio',
  );
  badgeClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-pistachio-tint border-borderLightStrong text-pistachio-ink'
      : 'bg-charcoal-surface border-slateBorder text-pistachio',
  );
  titleClass = computed(() => (this.theme() === 'light' ? 'text-inkLight' : 'text-white'));
  descClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-muted'));
}
