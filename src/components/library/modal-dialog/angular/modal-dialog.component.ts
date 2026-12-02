import { Component, ChangeDetectionStrategy, HostListener, computed, input, model, output } from '@angular/core';

@Component({
  selector: 'st-modal-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <div
        class="fixed inset-0 w-full h-full z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overscroll-contain transition-opacity duration-150 motion-reduce:transition-none"
        (click)="onBackdropClick($event)"
      >
        <div
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="title() || null"
          [class]="sizeClass() + ' ' + containerThemeClass()"
          class="w-full border rounded-2xl overflow-hidden flex flex-col max-h-modal transition-transform duration-150"
          (click)="$event.stopPropagation()"
        >
          <div class="px-6 py-4 sm:px-7 sm:py-5 border-b flex items-center justify-between gap-4" [class]="headerBorderClass()">
            <div class="min-w-0">
              <h2 class="text-lg sm:text-xl font-bold font-display tracking-tight truncate" [class]="titleClass()">
                {{ title() }}
              </h2>
              @if (subtitle()) {
                <p class="text-xs mt-0.5 truncate" [class]="subtitleClass()">{{ subtitle() }}</p>
              }
            </div>

            @if (showCloseButton()) {
              <button
                type="button"
                (click)="cerrar()"
                class="w-8 h-8 rounded-lg transition-colors flex items-center justify-center cursor-pointer flex-shrink-0 focus-visible:outline-none focus-visible:ring-2"
                [class]="closeBtnClass()"
                title="Cerrar modal"
                aria-label="Cerrar modal"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            }
          </div>

          <div class="p-6 sm:p-7 overflow-y-auto overscroll-contain flex-1 space-y-4">
            <ng-content></ng-content>
          </div>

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
  theme = input<'dark' | 'light'>('dark');
  showCloseButton = input<boolean>(true);
  closeOnBackdrop = input<boolean>(true);
  closeOnEscape = input<boolean>(true);

  closed = output<void>();

  containerThemeClass = computed(() =>
    this.theme() === 'light'
      ? 'bg-surfaceLight border-borderLight text-inkLight shadow-elevated-light'
      : 'bg-slateCard border-slateBorder text-white shadow-2xl',
  );
  headerBorderClass = computed(() =>
    this.theme() === 'light' ? 'border-borderLight' : 'border-slateBorder-subtle',
  );
  titleClass = computed(() => (this.theme() === 'light' ? 'text-inkLight' : 'text-white'));
  subtitleClass = computed(() => (this.theme() === 'light' ? 'text-mutedLight' : 'text-muted'));
  closeBtnClass = computed(() =>
    this.theme() === 'light'
      ? 'text-mutedLight hover:text-inkLight hover:bg-surfaceLightMuted focus-visible:ring-pistachio-ink/40'
      : 'text-muted hover:text-white hover:bg-slateBorder-subtle focus-visible:ring-pistachio/60',
  );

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

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.visible() && this.closeOnEscape()) {
      this.cerrar();
    }
  }
}
