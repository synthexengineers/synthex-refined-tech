import { Component, ChangeDetectionStrategy, output, input } from '@angular/core';

@Component({
  selector: 'st-command-k-trigger',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      (click)="onOpen.emit()"
      class="flex items-center justify-between gap-3 h-8 bg-slateSurface text-muted border border-slateBorder px-3 rounded-md text-xs leading-none hover:border-pistachio/40 transition-colors w-48 cursor-pointer font-sans box-border"
    >
      <span class="flex items-center gap-1.5">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <span>{{ placeholder() }}</span>
      </span>
      <kbd class="inline-flex items-center justify-center h-5 px-1.5 rounded leading-none bg-charcoal border border-slateBorder text-xs text-white font-mono">{{ shortcut() }}</kbd>
    </button>
  `,
})
export class CommandKTriggerComponent {
  placeholder = input<string>('Buscar o ejecutar...');
  shortcut = input<string>('Ctrl K');
  onOpen = output<void>();
}
