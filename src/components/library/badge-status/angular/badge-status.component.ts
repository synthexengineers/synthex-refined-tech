import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

export type BadgeStatusKind = 'success' | 'warning' | 'error' | 'neutral';

@Component({
  selector: 'st-badge-status',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-slateSurface border border-slateBorder"
      [class]="textClass()"
    >
      <span class="w-1.5 h-1.5 rounded-full shrink-0" [class]="dotClass()"></span>
      {{ label() }}
    </span>
  `,
})
export class BadgeStatusComponent {
  label = input.required<string>();
  status = input<BadgeStatusKind>('success');

  dotClass = computed<string>(() => {
    switch (this.status()) {
      case 'success':
        return 'bg-pistachio';
      case 'warning':
        return 'bg-gold';
      case 'error':
        return 'bg-red-400';
      case 'neutral':
      default:
        return 'bg-muted';
    }
  });

  textClass = computed<string>(() => {
    switch (this.status()) {
      case 'success':
        return 'text-pistachio';
      case 'warning':
        return 'text-gold';
      case 'error':
        return 'text-red-400';
      case 'neutral':
      default:
        return 'text-snow';
    }
  });
}
