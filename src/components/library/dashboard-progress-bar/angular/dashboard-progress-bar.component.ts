import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import {
  calculateUtilizationPercentage,
  clampPercentage,
  getProgressToneClasses,
  resolveProgressTone,
  type ProgressTone,
  type ProgressToneClasses,
} from '../shared/progress-utils';

export type { ProgressTone, ProgressToneClasses };

@Component({
  selector: 'st-dashboard-progress-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full p-4 rounded-xl bg-charcoal-surface border border-slateBorder flex flex-col gap-2.5 font-sans">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-1.5 h-1.5 rounded-full shrink-0" [class]="toneClasses().dotClass"></span>
          <span class="text-xs font-medium text-snow truncate">{{ label() }}</span>
        </div>

        <div class="flex items-center gap-2 shrink-0 font-mono text-xs tabular-nums">
          @if (unit()) {
            <span class="text-muted">{{ value() }}{{ unit() }} / {{ max() }}{{ unit() }}</span>
          }
          @if (showPercentage()) {
            <span class="font-semibold" [class]="toneClasses().textClass">{{ percentage() }}%</span>
          }
        </div>
      </div>

      <div
        class="w-full h-2 rounded-full bg-charcoal border border-slateBorder overflow-hidden"
        role="progressbar"
        [attr.aria-label]="label()"
        [attr.aria-valuenow]="value()"
        aria-valuemin="0"
        [attr.aria-valuemax]="max()"
      >
        <div
          class="h-full rounded-full transition-width duration-300 ease-out motion-reduce:transition-none"
          [class]="toneClasses().barClass"
          [style.width.%]="barWidthPercent()"
        ></div>
      </div>

      @if (subtitle()) {
        <p class="text-xs font-mono text-muted">{{ subtitle() }}</p>
      }
    </div>
  `,
})
export class DashboardProgressBarComponent {
  label = input.required<string>();
  value = input<number>(0);
  max = input<number>(100);
  unit = input<string>('');
  subtitle = input<string>('');
  showPercentage = input<boolean>(true);
  showWarning = input<boolean>(true);
  warningThreshold = input<number>(80);

  percentage = computed<number>(() =>
    calculateUtilizationPercentage(this.value(), this.max()),
  );

  barWidthPercent = computed<number>(() => clampPercentage(this.percentage()));

  tone = computed<ProgressTone>(() =>
    resolveProgressTone(this.percentage(), {
      showWarning: this.showWarning(),
      warningThreshold: this.warningThreshold(),
    }),
  );

  toneClasses = computed<ProgressToneClasses>(() =>
    getProgressToneClasses(this.tone()),
  );
}
