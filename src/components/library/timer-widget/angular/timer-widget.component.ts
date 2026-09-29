import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'st-timer-widget',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="inline-flex items-center gap-3 bg-[#111111] border border-[#2A2A2A] px-3 py-1.5 rounded-lg font-mono text-xs">
      <span
        class="w-2 h-2 rounded-full"
        [class.bg-[#E0F9B5]]="active()"
        [class.bg-[#8E8E93]]="!active()"
      ></span>
      <span class="text-white font-bold tracking-wider">{{ time() }}</span>
      <button
        (click)="onToggle.emit()"
        class="text-[11px] text-[#E0F9B5] hover:underline cursor-pointer"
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
