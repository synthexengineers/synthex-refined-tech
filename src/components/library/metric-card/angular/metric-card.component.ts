import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

export type MetricTrendDirection = 'up' | 'down' | 'neutral';
export type MetricAccent = 'pistachio' | 'gold' | 'snow' | 'danger' | 'muted';

@Component({
  selector: 'st-metric-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-4 rounded-xl bg-slateSurface border border-slateBorder flex flex-col gap-1 w-full min-w-0 font-sans">
      <span class="text-xs text-muted uppercase font-mono tracking-wider truncate">{{ label() }}</span>
      <span class="text-2xl font-bold text-white font-mono tabular-nums">{{ value() }}</span>
      @if (subtitle()) {
        <span class="text-xs text-muted font-mono truncate">{{ subtitle() }}</span>
      }
      @if (trend()) {
        <span class="text-xs font-mono" [class]="trendColorClass()">{{ trendPrefix() }} {{ trend() }}</span>
      }
      <ng-content></ng-content>
    </div>
  `,
})
export class MetricCardComponent {
  label = input.required<string>();
  value = input.required<string>();
  trend = input<string>();
  subtitle = input<string>('');
  trendDirection = input<MetricTrendDirection>('up');
  accent = input<MetricAccent>('pistachio');

  trendPrefix = computed<string>(() => {
    switch (this.trendDirection()) {
      case 'down':
        return '↓';
      case 'neutral':
        return '•';
      case 'up':
      default:
        return '↑';
    }
  });

  trendColorClass = computed<string>(() => {
    switch (this.accent()) {
      case 'gold':
        return 'text-gold';
      case 'snow':
        return 'text-snow';
      case 'danger':
        return 'text-red-400';
      case 'muted':
        return 'text-muted';
      case 'pistachio':
      default:
        return 'text-pistachio';
    }
  });
}
