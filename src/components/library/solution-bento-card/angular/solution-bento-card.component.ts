import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-solution-bento-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="p-8 sm:p-10 rounded-3xl bg-slateSurface/80 border border-slateBorder hover:border-pistachio/40 transition-surface duration-300 flex flex-col justify-between group shadow-sm font-sans h-full">
      <div>
        <div class="flex items-center justify-between mb-6">
          <div class="w-12 h-12 rounded-xl bg-pistachio/10 border border-pistachio/20 flex items-center justify-center text-pistachio group-hover:scale-105 transition-transform">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          @if (badge()) {
            <span class="px-3 py-1 rounded-full bg-slateCard text-pistachio text-sm font-mono font-semibold border border-slateBorder">
              {{ badge() }}
            </span>
          }
        </div>

        <h3 class="text-2xl sm:text-3xl font-display font-bold text-white mb-4 group-hover:text-pistachio transition-colors">
          {{ title() }}
        </h3>

        <p class="text-sm sm:text-base text-muted font-sans leading-relaxed mb-8">
          {{ description() }}
        </p>

        @if (bulletPoints().length > 0) {
          <ul class="space-y-3 mb-10 text-sm font-sans text-white/80">
            @for (point of bulletPoints(); track point) {
              <li class="flex items-start gap-3">
                <span class="w-1.5 h-1.5 rounded-full bg-pistachio mt-2 shrink-0"></span>
                <span>{{ point }}</span>
              </li>
            }
          </ul>
        }
      </div>

      <div>
        <a
          [href]="ctaHref()"
          class="inline-flex items-center justify-between w-full px-5 py-3.5 rounded-xl bg-slateCard hover:bg-slateBorder/80 text-white hover:text-pistachio border border-slateBorder hover:border-pistachio/50 font-display font-semibold text-sm transition-colors duration-200 group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
        >
          <span>{{ ctaText() }}</span>
          <svg class="w-4 h-4 text-pistachio transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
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
}
