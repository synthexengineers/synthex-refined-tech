import { Component, ChangeDetectionStrategy, output, input } from '@angular/core';

@Component({
  selector: 'st-command-k-trigger',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      data-open-cmd
      (click)="onOpen.emit()"
      [attr.aria-label]="placeholder() + ' ' + shortcut()"
      class="inline-flex items-center gap-2 h-8 px-2.5 sm:px-3 rounded-lg text-xs font-mono leading-none text-muted hover:text-white bg-slateSurface hover:bg-slateBorder/80 border border-slateBorder hover:border-pistachio/50 transition-colors cursor-pointer shadow-sm shrink-0 group active:scale-95 box-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
    >
      <svg
        class="w-3.5 h-3.5 text-pistachio group-hover:scale-110 transition-transform"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <span class="hidden sm:inline text-white/80 group-hover:text-white transition-colors">
        {{ placeholder() }}
      </span>
      <kbd class="hidden lg:inline-flex items-center justify-center h-5 px-1.5 rounded leading-none bg-charcoal border border-slateBorder text-xs text-white/70 font-mono shadow-inner">
        {{ shortcut() }}
      </kbd>
    </button>
  `,
})
export class CommandKTriggerComponent {
  placeholder = input<string>('Buscar…');
  shortcut = input<string>('⌘K');
  onOpen = output<void>();
}
