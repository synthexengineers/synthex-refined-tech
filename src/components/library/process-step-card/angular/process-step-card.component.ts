import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

@Component({
  selector: 'st-process-step-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="p-8 rounded-3xl border transition-surface duration-300 flex flex-col justify-between group font-sans h-full"
      [class]="cardClass()"
    >
      <div>
        <div class="flex items-center justify-between mb-6">
          <span class="text-2xl sm:text-3xl font-mono font-bold tracking-tight" [class]="numClass()">
            {{ stepNumber() }}
          </span>
          <div class="w-8 h-8 rounded-lg border flex items-center justify-center" [class]="iconBoxClass()">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
        </div>

        <h3 class="text-xl font-display font-bold mb-3 transition-colors" [class]="titleClass()">
          {{ title() }}
        </h3>

        <p class="text-sm font-sans leading-relaxed" [class]="descClass()">
          {{ description() }}
        </p>
      </div>

      @if (badge()) {
        <div class="mt-8 pt-4 border-t" [class]="badgeWrapClass()">
          <span [class]="badgePillClass()">
            {{ badge() }}
          </span>
        </div>
      }
    </article>
  `,
})
export class ProcessStepCardComponent {
  stepNumber = input<string>('01');
  title = input<string>('');
  description = input<string>('');
  badge = input<string>('');
  theme = input<'dark' | 'light'>('dark');

  cardClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
      : 'bg-slateSurface/80 border-slateBorder hover:border-pistachio/40 shadow-sm',
  );
  numClass = computed(() => (this.theme() === 'light' ? 'text-inkLight' : 'text-pistachio'));
  iconBoxClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-pistachio-tint border-borderLight text-inkLight'
      : 'bg-pistachio/10 border-pistachio/20 text-pistachio',
  );
  titleClass = computed(() =>
    this.theme() === 'light' ? 'text-inkLight' : 'text-white group-hover:text-pistachio',
  );
  descClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-muted'));
  badgeWrapClass = computed(() =>
    this.theme() === 'light' ? 'border-borderLight' : 'border-slateBorder/50',
  );
  badgePillClass = computed(() =>
    this.theme() === 'light'
      ? 'inline-flex px-3 py-1 rounded-full bg-pistachio-tint border border-borderLight text-inkLight text-xs font-mono font-semibold'
      : 'text-sm font-mono text-muted',
  );
}
