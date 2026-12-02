import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

@Component({
  selector: 'st-solution-bento-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="p-8 sm:p-10 rounded-3xl border transition-surface duration-300 flex flex-col justify-between group font-sans h-full"
      [class]="cardClass()"
    >
      <div>
        <div class="flex items-center justify-between mb-6">
          <div
            class="w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-transform"
            [class]="iconBoxClass()"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          @if (badge()) {
            <span
              class="px-3 py-1 rounded-full text-sm font-mono font-semibold border"
              [class]="badgeClass()"
            >
              {{ badge() }}
            </span>
          }
        </div>

        <h3 class="text-2xl sm:text-3xl font-display font-bold mb-4 transition-colors" [class]="titleClass()">
          {{ title() }}
        </h3>

        <p class="text-sm sm:text-base font-sans leading-relaxed mb-8" [class]="descClass()">
          {{ description() }}
        </p>

        @if (bulletPoints().length > 0) {
          <ul class="space-y-3 mb-10 text-sm font-sans" [class]="listClass()">
            @for (point of bulletPoints(); track point) {
              <li class="flex items-start gap-3">
                <span class="w-1.5 h-1.5 rounded-full mt-2 shrink-0" [class]="dotClass()"></span>
                <span>{{ point }}</span>
              </li>
            }
          </ul>
        }
      </div>

      <div>
        <a
          [href]="ctaHref()"
          class="inline-flex items-center justify-between w-full px-5 py-3.5 rounded-xl border font-display font-semibold text-sm transition-colors duration-200 group/btn focus-visible:outline-none focus-visible:ring-2"
          [class]="ctaClass()"
        >
          <span>{{ ctaText() }}</span>
          <svg
            class="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform"
            [class]="ctaIconClass()"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </article>
  `,
})
export class SolutionBentoCardComponent {
  title = input<string>('');
  description = input<string>('');
  badge = input<string>('');
  bulletPoints = input<string[]>([]);
  ctaText = input<string>('Ver tarifas');
  ctaHref = input<string>('/servicios/');
  theme = input<'dark' | 'light'>('dark');

  cardClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
      : 'bg-slateSurface/80 border-slateBorder hover:border-pistachio/40 shadow-sm',
  );
  iconBoxClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-pistachio-tint border-borderLight text-inkLight'
      : 'bg-pistachio/10 border-pistachio/20 text-pistachio',
  );
  badgeClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-pistachio-tint text-inkLight border-borderLight'
      : 'bg-slateCard text-pistachio border-slateBorder',
  );
  titleClass = computed(() =>
    this.theme() === 'light' ? 'text-inkLight' : 'text-white group-hover:text-pistachio',
  );
  descClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-muted'));
  listClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-white/80'));
  dotClass = computed(() => (this.theme() === 'light' ? 'bg-status-success-light' : 'bg-pistachio'));
  ctaClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLightMuted hover:bg-charcoal text-inkLight hover:text-pistachio border-borderLightStrong hover:border-charcoal focus-visible:ring-charcoal/40'
      : 'bg-slateCard hover:bg-slateBorder/80 text-white hover:text-pistachio border-slateBorder hover:border-pistachio/50 focus-visible:ring-pistachio/60',
  );
  ctaIconClass = computed(() =>
    this.theme() === 'light' ? 'text-inkLight group-hover/btn:text-pistachio' : 'text-pistachio',
  );
}
