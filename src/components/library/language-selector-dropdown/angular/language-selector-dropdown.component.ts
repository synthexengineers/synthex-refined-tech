import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';

@Component({
  selector: 'st-language-selector-dropdown',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative inline-block text-left shrink-0 font-sans">
      <button
        type="button"
        (click)="isOpen.set(!isOpen())"
        class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-white/80 hover:text-white bg-slateSurface hover:bg-slateBorder/80 border border-slateBorder hover:border-pistachio/50 transition-colors cursor-pointer shadow-sm group select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
        aria-haspopup="listbox"
        [attr.aria-expanded]="isOpen()"
        [attr.aria-label]="'Idioma: ' + currentLang().toUpperCase()"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-pistachio shrink-0"></span>
        <span class="tracking-wider uppercase text-pistachio font-bold">
          {{ currentLang() }}
        </span>
        <svg
          class="w-3.5 h-3.5 text-white/50 transition-transform duration-200 ease-out group-hover:text-white shrink-0"
          [class.rotate-180]="isOpen()"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      @if (isOpen()) {
        <div
          class="absolute right-0 mt-2 w-44 bg-charcoal border border-slateBorder rounded-xl shadow-2xl py-1.5 z-50 overflow-hidden origin-top"
          role="listbox"
        >
          <div class="px-3 py-1 text-xs font-mono text-muted uppercase tracking-wider border-b border-slateBorder/50">
            Idioma / Language
          </div>

          <button
            type="button"
            (click)="selectLang('es')"
            class="w-full text-left px-3 py-2 hover:bg-slateBorder flex items-center justify-between text-xs font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
            [class.text-white]="currentLang() === 'es'"
            [class.text-muted]="currentLang() !== 'es'"
          >
            <div class="flex items-center gap-2">
              <span class="text-white/60 font-mono text-xs">ES</span>
              <span [class.font-medium]="currentLang() === 'es'">Español</span>
            </div>
            @if (currentLang() === 'es') {
              <span class="text-pistachio font-bold">✓</span>
            }
          </button>

          <button
            type="button"
            (click)="selectLang('en')"
            class="w-full text-left px-3 py-2 hover:bg-slateBorder flex items-center justify-between text-xs font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
            [class.text-white]="currentLang() === 'en'"
            [class.text-muted]="currentLang() !== 'en'"
          >
            <div class="flex items-center gap-2">
              <span class="text-white/60 font-mono text-xs">EN</span>
              <span [class.font-medium]="currentLang() === 'en'">English</span>
            </div>
            @if (currentLang() === 'en') {
              <span class="text-pistachio font-bold">✓</span>
            }
          </button>
        </div>
      }
    </div>
  `,
})
export class LanguageSelectorDropdownComponent {
  currentLang = input<'es' | 'en'>('es');
  langChange = output<'es' | 'en'>();
  isOpen = signal<boolean>(false);

  selectLang(lang: 'es' | 'en'): void {
    this.isOpen.set(false);
    if (lang !== this.currentLang()) {
      this.langChange.emit(lang);
    }
  }
}
