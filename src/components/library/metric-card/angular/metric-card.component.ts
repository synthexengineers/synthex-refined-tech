import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

export type MetricTrendDirection = 'up' | 'down' | 'neutral';
export type MetricAccent = 'pistachio' | 'gold' | 'snow' | 'danger' | 'muted';

@Component({
  selector: 'st-metric-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-4 rounded-xl border flex flex-col gap-1 w-full min-w-0 font-sans" [class]="cardClass()">
      <span class="text-xs uppercase font-mono tracking-wider truncate" [class]="mutedClass()">{{ label() }}</span>
      <span class="text-2xl font-bold font-mono tabular-nums" [class]="valueClass()">{{ value() }}</span>
      @if (subtitle()) {
        <span class="text-xs font-mono truncate" [class]="mutedClass()">{{ subtitle() }}</span>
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
  theme = input<'dark' | 'light'>('dark');

  cardClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border-borderLight shadow-card-light'
      : 'bg-slateSurface border-slateBorder',
  );
  valueClass = computed(() => (this.theme() === 'light' ? 'text-inkLight' : 'text-white'));
  mutedClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-muted'));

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
    const isLight = this.theme() === 'light';
    switch (this.accent()) {
      case 'gold':
        return isLight ? 'text-status-warning-light' : 'text-gold';
      case 'snow':
        return isLight ? 'text-inkLight' : 'text-snow';
      case 'danger':
        return isLight ? 'text-status-danger-light' : 'text-red-400';
      case 'muted':
        return isLight ? 'text-mutedLight' : 'text-muted';
      case 'pistachio':
      default:
        return isLight ? 'text-pistachio-ink' : 'text-pistachio';
    }
  });
}
