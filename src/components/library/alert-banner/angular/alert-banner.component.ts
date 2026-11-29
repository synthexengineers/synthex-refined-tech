import { Component, ChangeDetectionStrategy, computed, input, model, output } from '@angular/core';
import {
  getAlertToneConfig,
  resolveAlertRole,
  type AlertToneConfig,
  type AlertVariant,
} from '../shared/alert-tone';

export type { AlertVariant, AlertToneConfig };

@Component({
  selector: 'st-alert-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!dismissed()) {
      <div
        [attr.role]="roleAttr()"
        class="w-full p-4 rounded-xl bg-charcoal-surface border border-slateBorder text-snow flex items-start justify-between gap-3 font-sans"
      >
        <div class="flex items-start gap-2.5 min-w-0">
          <span
            class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
            [class]="toneConfig().dotClass"
          ></span>
          <div class="min-w-0 flex flex-col gap-0.5">
            @if (title()) {
              <p class="text-xs font-semibold tracking-tight" [class]="toneConfig().accentTextClass">
                {{ title() }}
              </p>
            }
            @if (message()) {
              <p class="text-xs text-snow/80 leading-relaxed">{{ message() }}</p>
            }
            <ng-content></ng-content>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <ng-content select="[actions]"></ng-content>
          @if (dismissible()) {
            <button
              type="button"
              (click)="dismiss()"
              class="w-7 h-7 rounded-lg text-muted hover:text-snow hover:bg-slateSurface transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Cerrar alerta"
              title="Cerrar alerta"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          }
        </div>
      </div>
    }
  `,
})
export class AlertBannerComponent {
  title = input<string>('');
  message = input<string>('');
  variant = input<AlertVariant>('info');
  dismissible = input<boolean>(false);
  dismissed = model<boolean>(false);

  onDismiss = output<void>();

  toneConfig = computed<AlertToneConfig>(() => getAlertToneConfig(this.variant()));
  roleAttr = computed<'alert' | 'status'>(() => resolveAlertRole(this.variant()));

  dismiss(): void {
    this.dismissed.set(true);
    this.onDismiss.emit();
  }
}
