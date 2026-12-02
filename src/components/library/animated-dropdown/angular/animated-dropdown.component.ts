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
      <button
        type="button"
        (click)="toggle()"
        [disabled]="disabled()"
        class="w-full min-h-input flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-base cursor-pointer group"
        [class]="triggerClass()"
        aria-haspopup="listbox"
        [attr.aria-expanded]="isOpen()"
      >
        <div class="flex items-center gap-2 truncate">
          <span class="w-2 h-2 rounded-full shrink-0" [class]="dotClass()"></span>
          <span class="truncate">{{ selectedLabel() || placeholder() }}</span>
        </div>
        <svg
          class="w-4 h-4 transition-transform duration-200 ease-out shrink-0"
          [class]="chevronClass()"
          [class.rotate-180]="isOpen()"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <div
        class="absolute left-0 mt-2 w-full rounded-xl py-1.5 z-40 overflow-hidden transition-opacity duration-200 ease-out origin-top motion-reduce:transition-none"
        [class]="menuClass()"
        [class.opacity-100]="isOpen()"
        [class.scale-100]="isOpen()"
        [class.pointer-events-auto]="isOpen()"
        [class.opacity-0]="!isOpen()"
        [class.scale-95]="!isOpen()"
        [class.pointer-events-none]="!isOpen()"
        role="listbox"
      >
        @if (header()) {
          <div class="px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border-b" [class]="headerClass()">
            {{ header() }}
          </div>
        }
        @if (searchable()) {
          <div class="px-3 py-2 border-b" [class]="searchWrapperClass()" (click)="$event.stopPropagation()">
            <input
              type="search"
              [value]="searchQuery()"
              (input)="onSearchInput($event)"
              (click)="$event.stopPropagation()"
              [placeholder]="searchPlaceholder()"
              [attr.aria-label]="searchPlaceholder()"
              class="w-full rounded-lg px-3 py-1.5 text-xs focus-visible:outline-none focus-visible:ring-2 transition-colors"
              [class]="searchInputClass()"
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
              class="w-full text-left px-3.5 py-2.5 flex items-center justify-between text-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2"
              [class]="optionClass()"
            >
              <span
                [class.font-medium]="item.value === value()"
                [class.text-white]="item.value === value() && theme() === 'dark'"
                [class.text-muted]="item.value !== value() && theme() === 'dark'"
                [class.text-inkLight]="item.value === value() && theme() === 'light'"
                [class.text-mutedLight]="item.value !== value() && theme() === 'light'"
              >
                {{ item.label }}
              </span>
              @if (item.value === value()) {
                <span class="font-bold" [class]="checkClass()">✓</span>
              }
            </button>
          }
          @if (searchable() && filteredItems().length === 0) {
            <div [class]="theme() === 'light' ? 'text-xs text-mutedLight px-3.5 py-2.5' : 'text-xs text-muted px-3.5 py-2.5'">Sin resultados</div>
          }
        </div>
      </div>
    </div>
  `,
})
export class AnimatedDropdownComponent {
  private readonly hostEl = inject(ElementRef);

  items = input<DropdownItem[]>([]);
  placeholder = input<string>('Seleccionar…');
  header = input<string>('Opciones Disponibles');
  disabled = input<boolean>(false);
  searchable = input<boolean>(false);
  searchPlaceholder = input<string>('Buscar…');
  theme = input<'dark' | 'light'>('dark');
  value = model<any>(null);

  isOpen = signal<boolean>(false);
  searchQuery = signal<string>('');

  triggerClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border border-borderLight hover:border-borderLightStrong text-inkLight shadow-card-light focus-visible:border-pistachio-ink focus-visible:ring-pistachio-ink/30'
      : 'bg-charcoal border border-slateBorder hover:border-slateBorder-focus text-white shadow-inner focus-visible:border-pistachio focus-visible:ring-pistachio/60',
  );
  dotClass = computed(() => (this.theme() === 'light' ? 'bg-pistachio-ink' : 'bg-pistachio'));
  chevronClass = computed(() =>
    this.theme() === 'light' ? 'text-mutedLight group-hover:text-inkLight' : 'text-muted group-hover:text-white',
  );
  menuClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border border-borderLight shadow-elevated-light'
      : 'bg-slateSurface-card border border-slateBorder shadow-2xl',
  );
  headerClass = computed(() =>
    this.theme() === 'light' ? 'text-mutedLight border-borderLight' : 'text-muted border-slateBorder/50',
  );
  searchWrapperClass = computed(() =>
    this.theme() === 'light' ? 'border-borderLight' : 'border-slateBorder/50',
  );
  searchInputClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-canvasLight border border-borderLight text-inkLight placeholder:text-mutedLight focus-visible:border-pistachio-ink focus-visible:ring-pistachio-ink/30'
      : 'bg-charcoal border border-slateBorder text-snow placeholder:text-muted focus-visible:border-pistachio focus-visible:ring-pistachio/60',
  );
  optionClass = computed(() =>
    this.theme() === 'light'
      ? 'hover:bg-surfaceLightMuted text-inkLight focus-visible:ring-pistachio-ink/40'
      : 'hover:bg-slateBorder text-white focus-visible:ring-pistachio/60',
  );
  checkClass = computed(() => (this.theme() === 'light' ? 'text-pistachio-ink' : 'text-pistachio'));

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
