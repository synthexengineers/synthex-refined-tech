import { Component, ChangeDetectionStrategy, output, input } from '@angular/core';

@Component({
  selector: 'st-command-k-trigger',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      (click)="onOpen.emit()"
      class="flex items-center justify-between gap-3 bg-slateSurface text-muted border border-slateBorder px-3 py-1.5 rounded-md text-xs hover:border-pistachio/40 transition-colors w-48 cursor-pointer font-sans"
    >
      <span class="flex items-center gap-1.5">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <span>{{ placeholder() }}</span>
      </span>
      <kbd class="bg-charcoal border border-slateBorder text-xs px-1.5 py-0.5 rounded text-white font-mono">{{ shortcut() }}</kbd>
    </button>
  `,
})
export class CommandKTriggerComponent {
  placeholder = input<string>('Buscar o ejecutar...');
  shortcut = input<string>('Ctrl K');
  onOpen = output<void>();
}
