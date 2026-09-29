import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';

@Component({
  selector: 'st-ledger-row',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center justify-between py-2 px-3 bg-[#111111] hover:bg-[#161616] border-b border-[#2A2A2A] text-xs font-mono transition-colors">
      <div class="flex items-center gap-3">
        <span class="text-[#8E8E93] w-12">#{{ index() }}</span>
        <button
          type="button"
          (click)="onCopyHash.emit(hash())"
          class="text-[#E0F9B5] hover:underline cursor-pointer"
          title="Copiar hash completo"
        >
          {{ truncatedHash() }}
        </button>
      </div>

      <div class="flex items-center gap-4">
        <span class="text-[#8E8E93] text-[11px]">{{ timestamp() }}</span>
        @if (verified()) {
          <span class="inline-flex items-center gap-1 text-[11px] text-[#E0F9B5]">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E0F9B5]"></span>
            Sellado
          </span>
        } @else {
          <span class="inline-flex items-center gap-1 text-[11px] text-[#F59E0B]">
            <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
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
