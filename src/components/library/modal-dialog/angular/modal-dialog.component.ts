import { Component, ChangeDetectionStrategy, input, model, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'st-modal-dialog',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <div
        class="fixed inset-0 w-screen h-screen min-h-screen z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150"
        (click)="onBackdropClick($event)"
      >
        <div
          [class]="sizeClass()"
          class="w-full bg-slateCard border border-slateBorder rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
          (click)="$event.stopPropagation()"
        >
          <!-- Cabecera -->
          <div class="px-6 py-4 sm:px-7 sm:py-5 border-b border-slateBorder-subtle flex items-center justify-between gap-4">
            <div class="min-w-0">
              <h2 class="text-lg sm:text-xl font-bold text-white font-display tracking-tight truncate">
                {{ title() }}
              </h2>
              @if (subtitle()) {
                <p class="text-xs text-muted mt-0.5 truncate">{{ subtitle() }}</p>
              }
            </div>

            @if (showCloseButton()) {
              <button
                type="button"
                (click)="cerrar()"
                class="w-8 h-8 rounded-lg text-muted hover:text-white hover:bg-slateBorder-subtle transition-colors flex items-center justify-center cursor-pointer flex-shrink-0"
                title="Cerrar modal"
                aria-label="Cerrar modal"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            }
          </div>

          <!-- Cuerpo -->
          <div class="p-6 sm:p-7 overflow-y-auto flex-1 space-y-4">
            <ng-content></ng-content>
          </div>

          <!-- Footer opcional -->
          <ng-content select="[slot=footer]"></ng-content>
        </div>
      </div>
    }
  `,
})
export class ModalDialogComponent {
  visible = model<boolean>(false);
  title = input<string>('');
  subtitle = input<string>('');
  size = input<'sm' | 'md' | 'lg' | 'xl' | '2xl'>('md');
  showCloseButton = input<boolean>(true);
  closeOnBackdrop = input<boolean>(true);

  closed = output<void>();

  sizeClass(): string {
    switch (this.size()) {
      case 'sm':
        return 'max-w-md';
      case 'md':
        return 'max-w-lg';
      case 'lg':
        return 'max-w-2xl';
      case 'xl':
        return 'max-w-3xl';
      case '2xl':
        return 'max-w-4xl';
      default:
        return 'max-w-lg';
    }
  }

  cerrar(): void {
    this.visible.set(false);
    this.closed.emit();
  }

  onBackdropClick(_event: MouseEvent): void {
    if (this.closeOnBackdrop()) {
      this.cerrar();
    }
  }
}
