import { Component, ChangeDetectionStrategy, computed, input, output } from '@angular/core';

@Component({
  selector: 'st-pricing-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="p-8 rounded-3xl border transition-surface duration-300 flex flex-col relative h-full font-sans"
      [class]="cardClass()"
    >
      @if (featured() && featuredLabel()) {
        <div
          class="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-mono font-bold shadow-md whitespace-nowrap z-20"
          [class]="featuredPillClass()"
        >
          {{ featuredLabel() }}
        </div>
      }

      <div class="flex-1 flex flex-col space-y-6">
        @if (badge() || secondaryMeta()) {
          <div class="flex items-center justify-between gap-3">
            @if (badge()) {
              <span
                class="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-mono font-bold border whitespace-nowrap"
                [class]="badgeClass()"
              >
                {{ badge() }}
              </span>
            }
            @if (secondaryMeta()) {
              <span class="text-sm font-mono whitespace-nowrap" [class]="mutedClass()">
                {{ secondaryMeta() }}
              </span>
            }
          </div>
        }

        <div class="space-y-2">
          <h3 class="text-2xl sm:text-3xl font-display font-bold tracking-tight" [class]="titleClass()">
            {{ title() }}
          </h3>
          @if (subtitle()) {
            <p class="text-base font-sans leading-relaxed" [class]="mutedClass()">
              {{ subtitle() }}
            </p>
          }
        </div>

        <div class="p-5 sm:p-6 rounded-2xl border space-y-2" [class]="priceBoxClass()">
          <div class="flex items-baseline gap-2">
            <span class="text-3xl sm:text-4xl font-mono font-bold tracking-tight whitespace-nowrap tabular-nums" [class]="titleClass()">
              {{ price() }}
            </span>
            @if (priceSuffix()) {
              <span class="text-sm font-mono whitespace-nowrap" [class]="mutedClass()">
                {{ priceSuffix() }}
              </span>
            }
          </div>
          @if (priceNote()) {
            <div class="text-sm font-mono font-semibold whitespace-nowrap pt-2 border-t" [class]="priceNoteClass()">
              {{ priceNote() }}
            </div>
          }
        </div>

        @if (features().length > 0) {
          <ul class="space-y-3 pt-1 text-sm sm:text-base font-sans" [class]="listClass()">
            @for (feat of features(); track feat) {
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" [class]="checkWrapClass()">
                  <svg class="w-3.5 h-3.5" [class]="checkIconClass()" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span class="flex-1 leading-relaxed">{{ feat }}</span>
              </li>
            }
          </ul>
        }

        <ng-content></ng-content>
      </div>

      <div class="mt-auto pt-6">
        <button
          type="button"
          (click)="onCtaClick.emit()"
          class="w-full py-3.5 px-6 rounded-full font-display font-bold text-base transition-colors duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2"
          [class]="ctaClass()"
        >
          <span>{{ ctaText() }}</span>
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </article>
  `,
})
export class PricingCardComponent {
  title = input<string>('Bolsa 40 horas');
  subtitle = input<string>('');
  badge = input<string>('');
  secondaryMeta = input<string>('');
  price = input<string>('1.700 €');
  priceSuffix = input<string>('+ IVA');
  priceNote = input<string>('');
  features = input<string[]>([]);
  featured = input<boolean>(false);
  featuredLabel = input<string>('Recomendado');
  ctaText = input<string>('Solicitar');
  theme = input<'dark' | 'light'>('dark');

  onCtaClick = output<void>();

  cardClass = computed(() => {
    const isLight = this.theme() === 'light';
    if (isLight) {
      return this.featured()
        ? 'bg-surfaceLight border-charcoal ring-1 ring-charcoal/10 shadow-elevated-light'
        : 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light';
    }
    return this.featured()
      ? 'bg-slateSurface border-pistachio shadow-glowPistachio'
      : 'bg-slateSurface/80 border-slateBorder hover:border-pistachio/40 shadow-sm';
  });

  featuredPillClass = computed(() =>
    this.theme() === 'light' ? 'bg-charcoal text-pistachio' : 'bg-pistachio text-charcoal',
  );

  badgeClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-pistachio-tint text-inkLight border-borderLight'
      : 'bg-pistachio/15 text-pistachio border-pistachio/30',
  );

  titleClass = computed(() => (this.theme() === 'light' ? 'text-inkLight' : 'text-white'));
  mutedClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-muted'));
  listClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-white/80'));

  priceBoxClass = computed(() =>
    this.theme() === 'light' ? 'bg-surfaceLightMuted border-borderLight' : 'bg-charcoal border-slateBorder',
  );

  priceNoteClass = computed(() =>
    this.theme() === 'light' ? 'text-inkLight border-borderLight' : 'text-pistachio border-slateBorder',
  );

  checkWrapClass = computed(() => (this.theme() === 'light' ? 'bg-pistachio-tint' : 'bg-pistachio/15'));
  checkIconClass = computed(() =>
    this.theme() === 'light' ? 'text-status-success-light' : 'text-pistachio',
  );

  ctaClass = computed(() => {
    const isLight = this.theme() === 'light';
    if (isLight) {
      return this.featured()
        ? 'bg-charcoal hover:bg-black text-pistachio focus-visible:ring-charcoal/40'
        : 'bg-surfaceLightMuted hover:bg-charcoal text-inkLight hover:text-pistachio border border-borderLightStrong hover:border-charcoal focus-visible:ring-charcoal/40';
    }
    return this.featured()
      ? 'bg-pistachio hover:bg-snow text-charcoal focus-visible:ring-pistachio/60'
      : 'bg-slateCard hover:bg-slateBorder text-white hover:text-pistachio border border-slateBorder hover:border-pistachio/40 focus-visible:ring-pistachio/60';
  });
}
