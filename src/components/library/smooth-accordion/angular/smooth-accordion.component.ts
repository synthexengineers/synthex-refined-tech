import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

export interface SmoothAccordionItem {
  id?: string;
  title: string;
  content: string;
  defaultOpen?: boolean;
}

@Component({
  selector: 'st-smooth-accordion',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-3.5 font-sans">
      @for (item of items(); track item.id ?? $index) {
        <div class="rounded-2xl bg-slateSurface/70 border border-slateBorder hover:border-pistachio/30 transition-colors duration-200 overflow-hidden text-left">
          <button
            type="button"
            [attr.aria-expanded]="isOpen($index)"
            (click)="toggle($index)"
            class="w-full p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-pistachio/50 text-left"
          >
            <span
              class="text-base sm:text-lg font-display font-bold transition-colors"
              [class.text-pistachio]="isOpen($index)"
              [class.text-white]="!isOpen($index)"
            >
              {{ item.title }}
            </span>
            <span
              class="w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors"
              [class.bg-pistachio-muted]="isOpen($index)"
              [class.border-pistachio]="isOpen($index)"
              [class.bg-charcoal]="!isOpen($index)"
              [class.border-slateBorder]="!isOpen($index)"
            >
              <svg
                class="w-4 h-4 transition-transform duration-300 ease-out"
                [class.text-pistachio]="isOpen($index)"
                [class.rotate-180]="isOpen($index)"
                [class.text-muted]="!isOpen($index)"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </button>

          @if (isOpen($index)) {
            <div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 text-sm sm:text-base text-white/80 font-sans leading-relaxed border-t border-slateBorder/50">
              <p>{{ item.content }}</p>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class SmoothAccordionComponent {
  items = input<SmoothAccordionItem[]>([
    {
      id: 'acc-1',
      title: '¿Cómo se garantiza la inmutabilidad del ledger?',
      content: 'Cada registro calcula un hash SHA-256 encadenado al bloque anterior.',
      defaultOpen: true,
    },
  ]);
  allowMultiple = input<boolean>(true);

  private openSet = signal<Set<number>>(new Set([0]));

  isOpen(index: number): boolean {
    return this.openSet().has(index);
  }

  toggle(index: number): void {
    const next = new Set(this.allowMultiple() ? this.openSet() : []);
    if (this.openSet().has(index)) {
      next.delete(index);
    } else {
      next.add(index);
    }
    this.openSet.set(next);
  }
}
