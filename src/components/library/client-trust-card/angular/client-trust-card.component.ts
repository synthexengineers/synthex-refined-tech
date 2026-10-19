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
      class="group inline-flex items-center gap-4 sm:gap-5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-slateSurface/60 border border-slateBorder hover:border-pistachio/50 hover:bg-slateCard/80 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-sm cursor-pointer font-sans"
      [attr.aria-label]="clientName() + (location() ? ' - ' + location() : '')"
    >
      @if (logoSrc()) {
        <img
          [src]="logoSrc()"
          [alt]="clientName()"
          class="h-7 sm:h-8 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
          width="120"
          height="44"
          loading="lazy"
        />
      } @else {
        <div class="w-8 h-8 rounded-lg bg-slateSurface border border-slateBorder flex items-center justify-center text-pistachio shrink-0">
          <svg class="w-5 h-5 text-pistachio transition-transform duration-300 group-hover:scale-105" viewBox="0 0 32 32" fill="none">
            <path d="M7 21L12 16L16 19L24 10" stroke="#E0F9B5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="24" cy="10" r="2" fill="#E0F9B5" />
            <path d="M19 10H24V15" stroke="#E0F9B5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      }

      <div class="text-left border-l border-slateBorder/60 pl-4 sm:pl-5">
        <span class="block font-display font-bold text-base sm:text-lg text-white group-hover:text-pistachio transition-colors leading-tight">
          {{ clientName() }}
        </span>
        @if (location()) {
          <span class="block text-sm font-sans text-muted leading-tight mt-0.5">
            {{ location() }}
          </span>
        }
      </div>
    </a>
  `,
})
export class ClientTrustCardComponent {
  clientName = input<string>('SD-M GmbH');
  location = input<string>('Alemania');
  href = input<string>('https://sd-kpi.com/');
  logoSrc = input<string>('/brand/sd-m-logo-dark.png');
}
