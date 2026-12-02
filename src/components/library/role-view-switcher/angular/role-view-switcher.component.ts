import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';

export type ActivePerspective = 'ADMIN' | 'USER_LABORAL' | 'USER_AUTONOMO';

@Component({
  selector: 'st-role-view-switcher',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative inline-block text-left select-none">
      <button
        type="button"
        (click)="isOpen.set(!isOpen())"
        class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-charcoal-surface hover:bg-slateSurface border border-slateBorder text-xs text-white transition-colors shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
      >
        @switch (activePerspective()) {
          @case ('ADMIN') {
            <svg class="w-3.5 h-3.5 text-pistachio" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            <span class="font-medium text-white">Admin</span>
          }
          @case ('USER_LABORAL') {
            <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            <span class="font-medium text-white">Colaborador</span>
          }
          @case ('USER_AUTONOMO') {
            <svg class="w-3.5 h-3.5 text-pistachio" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            <span class="font-medium text-white">Autónomo</span>
          }
        }
        <svg class="w-3.5 h-3.5 text-muted transition-transform duration-200 motion-reduce:transition-none" [class.rotate-180]="isOpen()" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      @if (isOpen()) {
        <div class="absolute right-0 mt-2 w-48 rounded-xl bg-charcoal-surface border border-slateBorder shadow-2xl p-1 z-50">
          <button
            type="button"
            (click)="select('ADMIN')"
            class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs hover:bg-slateSurface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
          >
            <div class="flex items-center gap-2">
              <svg class="w-3.5 h-3.5 text-pistachio" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              <span [class.text-white]="activePerspective() === 'ADMIN'" [class.text-muted]="activePerspective() !== 'ADMIN'" class="font-medium">Admin</span>
            </div>
            @if (activePerspective() === 'ADMIN') {
              <span class="text-pistachio font-bold text-xs">✓</span>
            }
          </button>
          <button
            type="button"
            (click)="select('USER_LABORAL')"
            class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs hover:bg-slateSurface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
          >
            <div class="flex items-center gap-2">
              <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              <span [class.text-white]="activePerspective() === 'USER_LABORAL'" [class.text-muted]="activePerspective() !== 'USER_LABORAL'" class="font-medium">Colaborador</span>
            </div>
            @if (activePerspective() === 'USER_LABORAL') {
              <span class="text-pistachio font-bold text-xs">✓</span>
            }
          </button>
          <button
            type="button"
            (click)="select('USER_AUTONOMO')"
            class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs hover:bg-slateSurface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
          >
            <div class="flex items-center gap-2">
              <svg class="w-3.5 h-3.5 text-pistachio" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span [class.text-white]="activePerspective() === 'USER_AUTONOMO'" [class.text-muted]="activePerspective() !== 'USER_AUTONOMO'" class="font-medium">Autónomo</span>
            </div>
            @if (activePerspective() === 'USER_AUTONOMO') {
              <span class="text-pistachio font-bold text-xs">✓</span>
            }
          </button>
        </div>
      }
    </div>
  `,
})
export class RoleViewSwitcherComponent {
  activePerspective = input<ActivePerspective>('ADMIN');
  onPerspectiveChange = output<ActivePerspective>();
  readonly isOpen = signal<boolean>(false);

  select(p: ActivePerspective): void {
    this.onPerspectiveChange.emit(p);
    this.isOpen.set(false);
  }
}
