import { Component, ChangeDetectionStrategy, input, model, output } from '@angular/core';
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
    <div class="w-full space-y-1.5">
      @if (label()) {
        <label [for]="id()" class="block text-xs font-medium text-white/80">
          {{ label() }}
          @if (required()) {
            <span class="text-pistachio ml-0.5">*</span>
          }
        </label>
      }

      <div class="relative">
        <select
          [id]="id()"
          [disabled]="disabled()"
          [value]="value()"
          (change)="alCambiar($any($event.target).value)"
          class="w-full appearance-none bg-charcoal border border-slateBorder hover:border-white/20 rounded-xl px-4 py-2.5 pr-10 text-sm text-white focus:outline-none focus:border-pistachio disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          @if (placeholder()) {
            <option value="" disabled [selected]="!value()" class="bg-slateCard text-muted">
              {{ placeholder() }}
            </option>
          }
          @for (opt of options(); track opt.value) {
            <option
              [value]="opt.value"
              [disabled]="opt.disabled"
              [selected]="opt.value === value()"
              class="bg-slateCard text-white"
            >
              {{ opt.label }}
            </option>
          }
        </select>

        <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-muted">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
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

  alCambiar(val: any): void {
    this.value.set(val);
    this.valueChanged.emit(val);
  }
}
