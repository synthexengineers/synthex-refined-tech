import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';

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
    <div class="relative inline-block font-sans text-xs">
      <button
        type="button"
        (click)="isOpen.set(!isOpen())"
        class="flex items-center gap-2 bg-charcoal border border-slateBorder hover:border-pistachio/40 px-3 py-1.5 rounded-lg text-white transition-colors cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="18" height="18">
          <rect x="10" y="10" width="180" height="180" rx="52" fill="#E0F9B5" />
          <g stroke="#111111" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="translate(41, 56)">
            <polyline points="40,24 14,46 40,68" />
            <line x1="53" y1="72" x2="69" y2="20" />
            <polyline points="82,24 108,46 82,68" />
          </g>
        </svg>
        <span class="font-medium text-white">{{ currentWorkspace()?.name || 'Seleccionar Empresa' }}</span>
        <span class="text-muted text-xs font-mono">▾</span>
      </button>

      @if (isOpen()) {
        <div class="absolute left-0 mt-1 w-52 bg-slateSurface-card border border-slateBorder rounded-lg shadow-xl z-50 py-1 overflow-hidden">
          @for (item of workspaces(); track item.id) {
            <button
              type="button"
              (click)="selectWorkspace(item)"
              class="w-full text-left px-3 py-2 hover:bg-slateBorder text-white flex items-center justify-between text-xs transition-colors"
            >
              <span>{{ item.name }}</span>
              @if (item.id === currentWorkspace()?.id) {
                <span class="text-pistachio">✓</span>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class WorkspaceSwitcherComponent {
  workspaces = input<WorkspaceItem[]>([
    { id: 'synthex', name: 'Synthex Matriz', isMain: true },
    { id: 'filial-de', name: 'Synthex GmbH (Alemania)' },
  ]);
  currentWorkspace = input<WorkspaceItem>({ id: 'synthex', name: 'Synthex Matriz', isMain: true });
  onSelect = output<WorkspaceItem>();

  isOpen = signal<boolean>(false);

  selectWorkspace(item: WorkspaceItem) {
    this.onSelect.emit(item);
    this.isOpen.set(false);
  }
}
