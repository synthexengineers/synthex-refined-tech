import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-client-trust-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="href()"
      target="_blank"
      rel="noopener noreferrer"
      class="group block rounded-2xl bg-slateSurface/70 border border-slateBorder hover:border-pistachio/40 p-6 sm:p-8 shadow-sm transition-colors transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60 font-sans"
      [attr.aria-label]="clientName() + ' - ' + kicker()"
    >
      <div class="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-slateBorder">
        <span class="font-mono text-xs uppercase tracking-widest text-pistachio font-semibold">
          {{ kicker() }}
        </span>
        <span
          aria-hidden="true"
          class="font-mono text-xs text-muted group-hover:text-pistachio transition-transform transition-colors duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
        <div class="md:col-span-4 bg-charcoal/90 border border-slateBorder group-hover:border-pistachio/25 rounded-xl p-6 sm:p-7 flex items-center justify-center min-h-28 transition-colors duration-300">
          @if (logoSrc()) {
            <img
              [src]="logoSrc()"
              [alt]="clientName()"
              class="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              width="160"
              height="48"
              loading="lazy"
              decoding="async"
            />
          } @else {
            <div class="flex items-center gap-3 text-pistachio transition-transform duration-300 group-hover:scale-105">
              <svg class="w-9 h-9" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="28" height="28" rx="8" stroke="#E0F9B5" stroke-opacity="0.35" stroke-width="1.5" />
                <path d="M8 21L13 15L17 18L24 10" stroke="#E0F9B5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <circle cx="24" cy="10" r="2" fill="#E0F9B5" />
              </svg>
              <span class="font-display font-bold text-lg tracking-tight text-white">ACME</span>
            </div>
          }
        </div>

        <div class="md:col-span-8 flex flex-col gap-2.5 text-left">
          <h3 class="text-xl sm:text-2xl font-display font-bold text-white tracking-tight leading-snug group-hover:text-pistachio transition-colors duration-300">
            {{ clientName() }}
          </h3>
          <p class="text-sm sm:text-base text-white/75 font-sans leading-relaxed">
            {{ summary() }}
          </p>
        </div>
      </div>
    </a>
  `,
})
export class ClientTrustCardComponent {
  clientName = input<string>('Acme Industrial GmbH');
  kicker = input<string>('Caso en producción');
  summary = input<string>(
    'Plataforma B2B de analítica operativa y automatización de procesos en producción con arquitectura limpia y disponibilidad continua.',
  );
  href = input<string>('https://example.com');
  logoSrc = input<string>('');
}
