import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

export interface WorkspaceItem {
  id: string;
  name: string;
  isMain?: boolean;
}

@Component({
  selector: 'st-workspace-switcher',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative font-sans text-xs"
      [class.block]="fullWidth()"
      [class.w-full]="fullWidth()"
      [class.inline-block]="!fullWidth()"
    >
      <button
        type="button"
        (click)="toggle()"
        aria-haspopup="listbox"
        [attr.aria-expanded]="isOpen()"
        class="flex items-center gap-2 bg-charcoal border border-slateBorder hover:border-pistachio/40 px-3 py-1.5 rounded-lg text-snow transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
        [class.w-full]="fullWidth()"
        [class.justify-between]="fullWidth()"
      >
        <span class="flex items-center gap-2 min-w-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="18" height="18" class="shrink-0" aria-hidden="true">
            <rect x="10" y="10" width="180" height="180" rx="52" fill="#E0F9B5" />
            <g stroke="#111111" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="translate(41, 56)">
              <polyline points="40,24 14,46 40,68" />
              <line x1="53" y1="72" x2="69" y2="20" />
              <polyline points="82,24 108,46 82,68" />
            </g>
          </svg>
          <span class="font-medium text-snow truncate">{{ currentWorkspace()?.name || 'Seleccionar Empresa' }}</span>
        </span>
        <span class="text-muted text-xs font-mono shrink-0 transition-transform duration-200 motion-reduce:transition-none" [class.rotate-180]="isOpen()">▾</span>
      </button>

      @if (isOpen()) {
        <div
          class="absolute left-0 mt-1 bg-slateSurface-card border border-slateBorder rounded-lg shadow-xl z-50 py-1 overflow-hidden"
          [class.w-full]="fullWidth()"
          [class.w-52]="!fullWidth()"
          role="listbox"
        >
          @for (item of workspaces(); track item.id) {
            <button
              type="button"
              role="option"
              [attr.aria-selected]="item.id === currentWorkspace()?.id"
              (click)="selectWorkspace(item)"
              class="w-full text-left px-3 py-2 hover:bg-slateBorder text-snow flex items-center justify-between text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
            >
              <span class="truncate">{{ item.name }}</span>
              @if (item.id === currentWorkspace()?.id) {
                <span class="text-pistachio shrink-0">✓</span>
              }
            </button>
          }
          <div class="border-t border-slateBorder pt-1 mt-1 empty:hidden"><ng-content select="[footer]"></ng-content></div>
        </div>
      }
    </div>
  `,
})
export class WorkspaceSwitcherComponent {
  private readonly hostEl = inject(ElementRef);

  workspaces = input<WorkspaceItem[]>([
    { id: 'synthex', name: 'Synthex Matriz', isMain: true },
    { id: 'filial-de', name: 'Synthex GmbH (Alemania)' },
  ]);
  currentWorkspace = input<WorkspaceItem>({ id: 'synthex', name: 'Synthex Matriz', isMain: true });
  fullWidth = input<boolean>(false);
  onSelect = output<WorkspaceItem>();

  isOpen = signal<boolean>(false);

  toggle(): void {
    this.isOpen.update((open) => !open);
  }

  selectWorkspace(item: WorkspaceItem): void {
    this.onSelect.emit(item);
    this.isOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    if (!this.hostEl.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }
}
