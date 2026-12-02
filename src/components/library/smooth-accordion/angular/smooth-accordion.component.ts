import { Component, ChangeDetectionStrategy, computed, input, signal } from '@angular/core';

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
        <div
          class="rounded-2xl border transition-colors duration-200 overflow-hidden text-left"
          [class]="cardClass()"
        >
          <button
            type="button"
            [attr.aria-expanded]="isOpen($index)"
            (click)="toggle($index)"
            class="w-full p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 text-left"
            [class]="focusRingClass()"
          >
            <span
              class="text-base sm:text-lg font-display font-bold transition-colors"
              [class]="titleColorClass(isOpen($index))"
            >
              {{ item.title }}
            </span>
            <span
              class="w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors"
              [class]="badgeCircleClass(isOpen($index))"
            >
              <svg
                class="w-4 h-4 transition-transform duration-300 ease-out motion-reduce:transition-none"
                [class.transition-none]="prefersReducedMotion"
                [class.rotate-180]="isOpen($index)"
                [class]="chevronColorClass(isOpen($index))"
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
            <div
              class="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 text-sm sm:text-base font-sans leading-relaxed border-t"
              [class]="contentClass()"
            >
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
  theme = input<'dark' | 'light'>('dark');

  private openSet = signal<Set<number>>(new Set([0]));
  readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

  cardClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
      : 'bg-slateSurface/70 border-slateBorder hover:border-pistachio/30',
  );
  focusRingClass = computed(() =>
    this.theme() === 'light' ? 'focus-visible:ring-pistachio-ink/40' : 'focus-visible:ring-pistachio/60',
  );
  contentClass = computed(() =>
    this.theme() === 'light'
      ? 'text-mutedLight border-borderLight'
      : 'text-white/80 border-slateBorder/50',
  );

  titleColorClass(open: boolean): string {
    if (this.theme() === 'light') {
      return open ? 'text-pistachio-ink' : 'text-inkLight';
    }
    return open ? 'text-pistachio' : 'text-white';
  }

  badgeCircleClass(open: boolean): string {
    if (this.theme() === 'light') {
      return open
        ? 'bg-pistachio-tint border-borderLightStrong'
        : 'bg-canvasLight border-borderLight';
    }
    return open ? 'bg-pistachio-muted border-pistachio' : 'bg-charcoal border-slateBorder';
  }

  chevronColorClass(open: boolean): string {
    if (this.theme() === 'light') {
      return open ? 'text-pistachio-ink' : 'text-mutedLight';
    }
    return open ? 'text-pistachio' : 'text-muted';
  }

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
