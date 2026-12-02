import { Component, ChangeDetectionStrategy, ElementRef, computed, viewChild, afterNextRender, input } from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'st-wavy-underline-heading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="w-full flex flex-col items-center justify-center gap-3 p-4 border rounded-xl font-display text-center"
      [class]="containerClass()"
    >
      <h2 class="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight leading-snug" [class]="headingColorClass()">
        @if (prefixText()) {
          <span>{{ prefixText() }} </span>
        }
        <span class="relative inline-block" [class]="highlightColorClass()">
          <span class="relative z-10">{{ highlightText() }}</span>
          <svg
            class="absolute left-0 -bottom-2 w-full h-3 overflow-visible pointer-events-none"
            viewBox="0 0 300 16"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              #wavyPath
              d="M2 10 Q 35 2, 75 9 T 150 9 T 225 9 T 298 9"
              [attr.stroke]="resolvedStrokeColor()"
              stroke-width="3"
              stroke-linecap="round"
            ></path>
          </svg>
        </span>
      </h2>

      @if (showReload()) {
        <button
          type="button"
          (click)="triggerAnimation()"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer mt-2 focus-visible:outline-none focus-visible:ring-2"
          [class]="reloadBtnClass()"
        >
          <svg class="w-3.5 h-3.5" [class]="highlightColorClass()" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          <span>Recargar animación</span>
        </button>
      }
    </div>
  `,
})
export class WavyUnderlineHeadingComponent {
  prefixText = input<string>('Ingeniería con');
  highlightText = input<string>('total transparencia.');
  strokeColor = input<string>('');
  theme = input<'dark' | 'light'>('dark');
  showReload = input<boolean>(true);

  wavyPathRef = viewChild<ElementRef<SVGPathElement>>('wavyPath');

  resolvedStrokeColor = computed(() =>
    this.strokeColor() || (this.theme() === 'light' ? '#111111' : '#E0F9B5'),
  );
  containerClass = computed(() =>
    this.theme() === 'light' ? 'bg-canvasLight border-borderLight' : 'bg-charcoal border-slateBorder',
  );
  headingColorClass = computed(() =>
    this.theme() === 'light' ? 'text-inkLight' : 'text-white',
  );
  highlightColorClass = computed(() =>
    this.theme() === 'light' ? 'text-inkLight' : 'text-pistachio',
  );
  reloadBtnClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight hover:bg-surfaceLightMuted text-inkLight border-borderLight focus-visible:ring-charcoal/40'
      : 'bg-slateSurface hover:bg-slateBorder text-white border-slateBorder focus-visible:ring-pistachio/60',
  );

  constructor() {
    afterNextRender(() => {
      this.triggerAnimation();
    });
  }

  triggerAnimation(): void {
    const el = this.wavyPathRef()?.nativeElement;
    if (!el) return;

    let length = 320;
    try {
      length = Math.ceil(el.getTotalLength()) + 20;
    } catch {
      length = 320;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    if (prefersReducedMotion) {
      gsap.set(el, { strokeDasharray: length, strokeDashoffset: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      el,
      {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 1,
      },
      {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        autoRound: false,
        overwrite: 'auto',
      }
    );
  }
}
