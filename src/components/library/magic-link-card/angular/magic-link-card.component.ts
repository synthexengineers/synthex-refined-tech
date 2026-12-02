import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'st-magic-link-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 rounded-2xl bg-slateSurface-card border border-slateBorder max-w-sm w-full text-center flex flex-col items-center gap-3 font-sans">
      <div class="w-10 h-10 rounded-xl bg-pistachio/10 border border-pistachio/20 flex items-center justify-center text-pistachio">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      </div>

      <h3 class="text-sm font-semibold text-white">Revisa tu bandeja de entrada</h3>
      <p class="text-xs text-muted leading-relaxed">
        Hemos enviado un enlace de acceso seguro a <span class="text-white font-mono">{{ email() }}</span>.
      </p>

      <button
        type="button"
        (click)="onResend.emit()"
        class="mt-2 text-xs text-pistachio hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
      >
        Reenviar enlace de acceso
      </button>
    </div>
  `,
})
export class MagicLinkCardComponent {
  email = input.required<string>();
  onResend = output<void>();
}
