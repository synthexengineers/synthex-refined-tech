import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'st-timer-widget',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="inline-flex items-center gap-3 bg-charcoal border border-slateBorder px-3.5 py-2 rounded-lg font-mono text-sm">
      <span
        class="w-2.5 h-2.5 rounded-full"
        [class.bg-pistachio]="active()"
        [class.bg-muted]="!active()"
      ></span>
      <span class="text-white font-bold tracking-wider tabular-nums">{{ time() }}</span>
      <button
        type="button"
        (click)="onToggle.emit()"
        class="text-xs font-medium text-pistachio hover:text-pistachio-hover hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
      >
        {{ active() ? 'Pausar' : 'Reanudar' }}
      </button>
    </div>
  `,
})
export class TimerWidgetComponent {
  time = input<string>('00:00:00');
  active = input<boolean>(false);
  onToggle = output<void>();
}
