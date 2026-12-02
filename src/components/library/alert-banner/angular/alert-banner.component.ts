import { Component, ChangeDetectionStrategy, computed, input, model, output } from '@angular/core';
import {
  getAlertToneConfig,
  resolveAlertRole,
  type AlertTheme,
  type AlertToneConfig,
  type AlertVariant,
} from '../shared/alert-tone';

export type { AlertTheme, AlertVariant, AlertToneConfig };

@Component({
  selector: 'st-alert-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!dismissed()) {
      <div
        [attr.role]="roleAttr()"
        class="w-full p-4 rounded-xl border flex items-start justify-between gap-3 font-sans"
        [class]="surfaceClasses()"
      >
        <div class="flex items-start gap-2.5 min-w-0">
          <span
            class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
            [class]="toneConfig().dotClass"
          ></span>
          <div class="min-w-0 flex flex-col gap-0.5">
            @if (title()) {
              <p class="text-sm font-semibold tracking-tight" [class]="toneConfig().accentTextClass">
                {{ title() }}
              </p>
            }
            @if (message()) {
              <p class="text-xs leading-relaxed" [class]="messageClass()">{{ message() }}</p>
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
              class="w-7 h-7 rounded-lg transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2"
              [class]="closeBtnClass()"
              aria-label="Cerrar alerta"
              title="Cerrar alerta"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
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
  theme = input<AlertTheme>('dark');
  dismissible = input<boolean>(false);
  dismissed = model<boolean>(false);

  onDismiss = output<void>();

  toneConfig = computed<AlertToneConfig>(() => getAlertToneConfig(this.variant(), this.theme()));
  roleAttr = computed<'alert' | 'status'>(() => resolveAlertRole(this.variant()));
  surfaceClasses = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border-borderLight text-inkLight shadow-card-light'
      : 'bg-charcoal-surface border-slateBorder text-snow',
  );
  messageClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-snow/80'));
  closeBtnClass = computed(() =>
    this.theme() === 'light'
      ? 'text-mutedLight hover:text-inkLight hover:bg-surfaceLightMuted focus-visible:ring-pistachio-ink/40'
      : 'text-muted hover:text-snow hover:bg-slateSurface focus-visible:ring-pistachio/60',
  );

  dismiss(): void {
    this.dismissed.set(true);
    this.onDismiss.emit();
  }
}
