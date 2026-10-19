import { Component, ChangeDetectionStrategy, input, model, output, signal, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DropdownOption<T = any> {
  value: T;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'st-dropdown-select',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full space-y-1.5 font-sans text-left relative">
      @if (label()) {
        <label class="block text-xs font-medium text-white/80">
          {{ label() }}
          @if (required()) {
            <span class="text-pistachio ml-0.5">*</span>
          }
        </label>
      }

      <div class="relative">
        <!-- Trigger Con Animación Suave y Chevron -->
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
            <span class="truncate">{{ selectedLabel() || placeholder() || 'Seleccionar opción' }}</span>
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
          class="absolute left-0 mt-2 w-full bg-slateSurface-card border border-slateBorder rounded-xl shadow-2xl py-1.5 z-50 overflow-hidden transition-all duration-200 ease-out origin-top"
          [class.opacity-100]="isOpen()"
          [class.scale-100]="isOpen()"
          [class.pointer-events-auto]="isOpen()"
          [class.opacity-0]="!isOpen()"
          [class.scale-95]="!isOpen()"
          [class.pointer-events-none]="!isOpen()"
          role="listbox"
        >
          @for (opt of options(); track opt.value) {
            <button
              type="button"
              (click)="select(opt)"
              [disabled]="opt.disabled"
              class="w-full text-left px-3.5 py-2.5 hover:bg-slateBorder text-white flex items-center justify-between text-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span [class.text-white]="opt.value === value()" [class.text-muted]="opt.value !== value()">
                {{ opt.label }}
              </span>
              @if (opt.value === value()) {
                <span class="text-pistachio font-bold">✓</span>
              }
            </button>
          }
        </div>
      </div>

      @if (errorText()) {
        <p class="text-xs text-red-400 mt-1">{{ errorText() }}</p>
      }
    </div>
  `,
})
export class DropdownSelectComponent {
  id = input<string>(`st-select-${Math.random().toString(36).substring(2, 9)}`);
  label = input<string>('');
  placeholder = input<string>('');
  required = input<boolean>(false);
  disabled = input<boolean>(false);
  errorText = input<string | null>(null);
  options = input<DropdownOption[]>([]);
  value = model<any>('');
  valueChanged = output<any>();

  readonly isOpen = signal<boolean>(false);

  constructor(private hostEl: ElementRef) {}

  toggle(): void {
    if (!this.disabled()) {
      this.isOpen.update((v) => !v);
    }
  }

  select(opt: DropdownOption): void {
    if (!opt.disabled) {
      this.value.set(opt.value);
      this.valueChanged.emit(opt.value);
      this.isOpen.set(false);
    }
  }

  selectedLabel(): string {
    const current = this.options().find((o) => o.value === this.value());
    return current ? current.label : '';
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    if (!this.hostEl.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }
}
