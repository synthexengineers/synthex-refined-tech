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
        class="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 p-4 font-sans overscroll-contain"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="ariaLabel()"
        (click)="close()"
      >
        <div
          class="w-full max-w-xl border rounded-2xl overflow-hidden"
          [class]="modalSurfaceClass()"
          (click)="$event.stopPropagation()"
        >
          <div class="px-5 py-4 flex items-center gap-3">
            <svg class="w-5 h-5 shrink-0" [class]="iconClass()" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              [value]="query()"
              (input)="onQueryInput($event)"
              [placeholder]="placeholder()"
              aria-label="Buscar comandos"
              class="w-full bg-transparent text-base focus-visible:outline-none focus-visible:ring-2 rounded-md font-sans"
              [class]="inputClass()"
              autocomplete="off"
              spellcheck="false"
            />
            <kbd class="hidden sm:inline-flex items-center justify-center h-5 px-2 text-xs font-mono border rounded shrink-0" [class]="kbdClass()">
              ESC
            </kbd>
          </div>

          <div class="max-h-palette overflow-y-auto overscroll-contain p-2 space-y-1 border-t" [class]="listBorderClass()">
            @if (filteredItems().length === 0) {
              <div class="py-8 px-4 text-center text-xs sm:text-sm font-mono" [class]="mutedClass()">
                {{ emptyText() }} "<span class="font-semibold" [class]="accentTextClass()">{{ query() }}</span>"
              </div>
            } @else {
              @for (item of filteredItems(); track item.id) {
                <button
                  type="button"
                  (click)="selectItem(item)"
                  class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                  [class]="itemBtnClass()"
                >
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="text-xs font-mono uppercase shrink-0" [class]="mutedClass()">{{ item.category }}</span>
                    <span class="truncate">{{ item.label }}</span>
                  </div>
                  @if (item.hint) {
                    <span class="text-xs font-mono shrink-0" [class]="mutedClass()">{{ item.hint }}</span>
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
  theme = input<'dark' | 'light'>('dark');
  items = input<CommandPaletteItem[]>([
    { id: 'nav-overview', category: 'Navegación', label: 'Ir al Panel Principal', hint: '#overview' },
    { id: 'act-copy-hash', category: 'Acciones', label: 'Copiar hash SHA-256', hint: 'Clipboard', copyValue: 'e3b0c442' },
  ]);
  placeholder = input<string>('Buscar comandos o acciones…');
  emptyText = input<string>('Sin resultados para');
  ariaLabel = input<string>('Paleta de comandos Spotlight');

  itemSelected = output<CommandPaletteItem>();
  closed = output<void>();

  query = signal<string>('');
  toastMessage = signal<string>('');

  modalSurfaceClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border-borderLight shadow-elevated-light'
      : 'bg-charcoal border-slateBorder shadow-2xl',
  );
  iconClass = computed(() => (this.theme() === 'light' ? 'text-pistachio-ink' : 'text-pistachio'));
  inputClass = computed(() =>
    this.theme() === 'light'
      ? 'text-inkLight placeholder-mutedLight focus-visible:ring-pistachio-ink/40'
      : 'text-white placeholder-muted focus-visible:ring-pistachio/60',
  );
  kbdClass = computed(() =>
    this.theme() === 'light'
      ? 'text-mutedLight bg-surfaceLightMuted border-borderLight'
      : 'text-white/70 bg-slateSurface border-slateBorder',
  );
  listBorderClass = computed(() => (this.theme() === 'light' ? 'border-borderLight' : 'border-slateBorder'));
  mutedClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-muted'));
  accentTextClass = computed(() => (this.theme() === 'light' ? 'text-pistachio-ink' : 'text-pistachio'));
  itemBtnClass = computed(() =>
    this.theme() === 'light'
      ? 'text-inkLight hover:bg-surfaceLightMuted focus-visible:ring-pistachio-ink/40'
      : 'text-white/80 hover:text-white hover:bg-slateSurface focus-visible:ring-pistachio/60',
  );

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
