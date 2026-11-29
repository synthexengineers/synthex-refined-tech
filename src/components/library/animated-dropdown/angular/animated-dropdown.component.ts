import {
  Component,
  ChangeDetectionStrategy,
  input,
  model,
  signal,
  computed,
  HostListener,
  ElementRef,
  inject,
} from '@angular/core';
import { type DropdownItem, filterDropdownItems } from '../shared/dropdown-filter';

export type { DropdownItem };

@Component({
  selector: 'st-animated-dropdown',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative inline-block w-full font-sans text-left">
      <!-- Botón Trigger -->
      <button
        type="button"
        (click)="toggle()"
        [disabled]="disabled()"
        class="w-full flex items-center justify-between gap-3 bg-charcoal border border-slateBorder hover:border-slateBorder-focus px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-pistachio disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer shadow-inner group"
        aria-haspopup="listbox"
        [attr.aria-expanded]="isOpen()"
      >
        <div class="flex items-center gap-2 truncate">
          <span class="w-2 h-2 rounded-full bg-pistachio shrink-0"></span>
          <span class="truncate">{{ selectedLabel() || placeholder() }}</span>
        </div>
        <svg
          class="w-4 h-4 text-muted transition-transform duration-200 ease-out group-hover:text-white shrink-0"
          [class.rotate-180]="isOpen()"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <!-- Panel Desplegable con Animación Suave -->
      <div
        class="absolute left-0 mt-2 w-full bg-slateSurface-card border border-slateBorder rounded-xl shadow-2xl py-1.5 z-40 overflow-hidden transition-all duration-200 ease-out origin-top"
        [class.opacity-100]="isOpen()"
        [class.scale-100]="isOpen()"
        [class.pointer-events-auto]="isOpen()"
        [class.opacity-0]="!isOpen()"
        [class.scale-95]="!isOpen()"
        [class.pointer-events-none]="!isOpen()"
        role="listbox"
      >
        @if (header()) {
          <div class="px-3.5 py-1.5 text-xs font-mono text-muted uppercase tracking-wider border-b border-slateBorder/50">
            {{ header() }}
          </div>
        }
        @if (searchable()) {
          <div class="px-3 py-2 border-b border-slateBorder/50" (click)="$event.stopPropagation()">
            <input
              type="search"
              [value]="searchQuery()"
              (input)="onSearchInput($event)"
              (click)="$event.stopPropagation()"
              [placeholder]="searchPlaceholder()"
              [attr.aria-label]="searchPlaceholder()"
              class="w-full bg-charcoal border border-slateBorder rounded-lg px-3 py-1.5 text-xs text-snow placeholder:text-muted focus:outline-none focus:border-pistachio transition-colors"
            />
          </div>
        }
        <div class="max-h-64 overflow-y-auto">
          @for (item of filteredItems(); track item.value) {
            <button
              type="button"
              role="option"
              [attr.aria-selected]="item.value === value()"
              (click)="selectItem(item)"
              [disabled]="item.disabled"
              class="w-full text-left px-3.5 py-2.5 hover:bg-slateBorder text-white flex items-center justify-between text-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span [class.text-white]="item.value === value()" [class.text-muted]="item.value !== value()">
                {{ item.label }}
              </span>
              @if (item.value === value()) {
                <span class="text-pistachio font-bold">✓</span>
              }
            </button>
          }
          @if (searchable() && filteredItems().length === 0) {
            <div class="text-xs text-muted px-3.5 py-2.5">Sin resultados</div>
          }
        </div>
      </div>
    </div>
  `,
})
export class AnimatedDropdownComponent {
  private readonly hostEl = inject(ElementRef);

  items = input<DropdownItem[]>([]);
  placeholder = input<string>('Seleccionar...');
  header = input<string>('Opciones Disponibles');
  disabled = input<boolean>(false);
  searchable = input<boolean>(false);
  searchPlaceholder = input<string>('Buscar...');
  value = model<any>(null);

  isOpen = signal<boolean>(false);
  searchQuery = signal<string>('');

  filteredItems = computed<DropdownItem[]>(() =>
    this.searchable()
      ? filterDropdownItems(this.items(), this.searchQuery())
      : this.items(),
  );

  toggle(): void {
    if (!this.disabled()) {
      const nextOpen = !this.isOpen();
      this.isOpen.set(nextOpen);
      if (!nextOpen) {
        this.searchQuery.set('');
      }
    }
  }

  selectItem(item: DropdownItem): void {
    if (!item.disabled) {
      this.value.set(item.value);
      this.isOpen.set(false);
      this.searchQuery.set('');
    }
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchQuery.set(target?.value ?? '');
  }

  selectedLabel(): string {
    const current = this.items().find((it) => it.value === this.value());
    return current ? current.label : '';
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    if (!this.hostEl.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
      this.searchQuery.set('');
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
      this.searchQuery.set('');
    }
  }
}
