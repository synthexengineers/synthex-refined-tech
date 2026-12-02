import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

export type BadgeStatusKind = 'success' | 'warning' | 'error' | 'neutral';

@Component({
  selector: 'st-badge-status',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border"
      [class]="containerClass() + ' ' + textClass()"
    >
      <span class="w-1.5 h-1.5 rounded-full shrink-0" [class]="dotClass()"></span>
      {{ label() }}
    </span>
  `,
})
export class BadgeStatusComponent {
  label = input.required<string>();
  status = input<BadgeStatusKind>('success');
  theme = input<'dark' | 'light'>('dark');

  containerClass = computed<string>(() => {
    if (this.theme() === 'light') {
      return this.status() === 'success'
        ? 'bg-pistachio-tint border-borderLightStrong'
        : 'bg-surfaceLight border-borderLight shadow-card-light';
    }
    return 'bg-slateSurface border-slateBorder';
  });

  dotClass = computed<string>(() => {
    const isLight = this.theme() === 'light';
    switch (this.status()) {
      case 'success':
        return isLight ? 'bg-pistachio-ink' : 'bg-pistachio';
      case 'warning':
        return isLight ? 'bg-status-warning-light' : 'bg-gold';
      case 'error':
        return isLight ? 'bg-status-danger-light' : 'bg-red-400';
      case 'neutral':
      default:
        return isLight ? 'bg-mutedLight' : 'bg-muted';
    }
  });

  textClass = computed<string>(() => {
    const isLight = this.theme() === 'light';
    switch (this.status()) {
      case 'success':
        return isLight ? 'text-pistachio-ink' : 'text-pistachio';
      case 'warning':
        return isLight ? 'text-status-warning-light' : 'text-gold';
      case 'error':
        return isLight ? 'text-status-danger-light' : 'text-red-400';
      case 'neutral':
      default:
        return isLight ? 'text-inkLight' : 'text-snow';
    }
  });
}
