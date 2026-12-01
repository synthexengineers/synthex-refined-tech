import { Component, ChangeDetectionStrategy, HostListener, computed, input, model, output, signal } from '@angular/core';

export interface CommandPaletteItem {
  id: string;
  category: string;
  label: string;
  hint?: string;
  href?: string;
  copyValue?: string;
  action?: string;
}

@Component({
  selector: 'st-command-palette-modal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <div
        class="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 p-4 font-sans"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="ariaLabel()"
        (click)="close()"
      >
        <div
          class="w-full max-w-xl bg-charcoal border border-slateBorder rounded-2xl shadow-2xl overflow-hidden"
          (click)="$event.stopPropagation()"
        >
          <div class="px-5 py-4 flex items-center gap-3">
            <svg class="w-5 h-5 text-pistachio shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              [value]="query()"
              (input)="onQueryInput($event)"
              [placeholder]="placeholder()"
              class="w-full bg-transparent text-base text-white placeholder-muted focus:outline-none font-sans"
              autocomplete="off"
              spellcheck="false"
            />
            <kbd class="hidden sm:inline-flex items-center justify-center h-5 px-2 text-xs font-mono text-white/70 bg-slateSurface border border-slateBorder rounded shrink-0">
              ESC
            </kbd>
          </div>

          <div class="max-h-palette overflow-y-auto p-2 space-y-1 border-t border-slateBorder">
            @if (filteredItems().length === 0) {
              <div class="py-8 px-4 text-center text-xs sm:text-sm text-muted font-mono">
                {{ emptyText() }} "<span class="text-pistachio font-semibold">{{ query() }}</span>"
              </div>
            } @else {
              @for (item of filteredItems(); track item.id) {
                <button
                  type="button"
                  (click)="selectItem(item)"
                  class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-slateSurface transition-colors text-left cursor-pointer"
                >
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="text-xs font-mono text-muted uppercase shrink-0">{{ item.category }}</span>
                    <span class="truncate">{{ item.label }}</span>
                  </div>
                  @if (item.hint) {
                    <span class="text-xs font-mono text-muted shrink-0">{{ item.hint }}</span>
                  }
                </button>
              }
            }
          </div>
        </div>
      </div>
    }

    @if (toastMessage()) {
      <div
        class="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-full bg-pistachio text-charcoal text-xs sm:text-sm font-mono font-bold shadow-lg flex items-center gap-2"
        role="status"
        aria-live="polite"
      >
        <span>{{ toastMessage() }}</span>
      </div>
    }
  `,
})
export class CommandPaletteModalComponent {
  visible = model<boolean>(false);
  items = input<CommandPaletteItem[]>([
    { id: 'nav-overview', category: 'Navegación', label: 'Ir al Panel Principal', hint: '#overview' },
    { id: 'act-copy-hash', category: 'Acciones', label: 'Copiar hash SHA-256', hint: 'Clipboard', copyValue: 'e3b0c442' },
  ]);
  placeholder = input<string>('Buscar comandos o acciones...');
  emptyText = input<string>('Sin resultados para');
  ariaLabel = input<string>('Paleta de comandos Spotlight');

  itemSelected = output<CommandPaletteItem>();
  closed = output<void>();

  query = signal<string>('');
  toastMessage = signal<string>('');

  filteredItems = computed(() => {
    const term = this.query().trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(
      (item) =>
        item.label.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term),
    );
  });

  onQueryInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.query.set(target?.value ?? '');
  }

  selectItem(item: CommandPaletteItem): void {
    if (item.copyValue && typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(item.copyValue).catch(() => {});
      this.toastMessage.set(`Copiado: ${item.label}`);
      setTimeout(() => this.toastMessage.set(''), 2200);
    }
    this.itemSelected.emit(item);
    this.close();
  }

  close(): void {
    this.visible.set(false);
    this.query.set('');
    this.closed.emit();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.visible()) {
      this.close();
    }
  }
}
