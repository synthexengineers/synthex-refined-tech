import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';

@Component({
  selector: 'st-ledger-row',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center justify-between py-2 px-3 bg-charcoal hover:bg-charcoal-surface border-b border-slateBorder text-xs font-mono transition-colors">
      <div class="flex items-center gap-3">
        <span class="text-muted w-12 tabular-nums">#{{ index() }}</span>
        <button
          type="button"
          (click)="onCopyHash.emit(hash())"
          class="text-pistachio hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
          title="Copiar hash completo"
          aria-label="Copiar hash completo"
        >
          {{ truncatedHash() }}
        </button>
      </div>

      <div class="flex items-center gap-4">
        <span class="text-muted text-xs tabular-nums">{{ timestamp() }}</span>
        @if (verified()) {
          <span class="inline-flex items-center gap-1 text-xs text-pistachio">
            <span class="w-1.5 h-1.5 rounded-full bg-pistachio"></span>
            Sellado
          </span>
        } @else {
          <span class="inline-flex items-center gap-1 text-xs text-amber-500">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Pendiente
          </span>
        }
      </div>
    </div>
  `,
})
export class TableLedgerRowComponent {
  index = input.required<number>();
  hash = input.required<string>();
  timestamp = input.required<string>();
  verified = input<boolean>(true);
  onCopyHash = output<string>();

  truncatedHash = computed(() => {
    const h = this.hash();
    if (h.length <= 16) return h;
    return `${h.slice(0, 8)}...${h.slice(-8)}`;
  });
}
