import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'st-language-selector-pill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      (click)="toggleLang()"
      class="inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-lg text-xs font-code font-medium leading-none text-white/80 hover:text-white bg-slateSurface hover:bg-slateBorder/80 border border-slateBorder hover:border-pistachio/50 transition-all cursor-pointer shadow-sm group active:scale-95 select-none box-border"
      [attr.aria-label]="ariaLabel()"
    >
      <span class="w-1.5 h-1.5 rounded-full bg-pistachio shrink-0"></span>
      <span
        [class.text-pistachio]="currentLang() === 'es'"
        [class.font-bold]="currentLang() === 'es'"
        [class.text-white]="currentLang() !== 'es'"
        [class.opacity-40]="currentLang() !== 'es'"
      >
        ES
      </span>
      <span class="text-white/30 font-light">/</span>
      <span
        [class.text-pistachio]="currentLang() === 'en'"
        [class.font-bold]="currentLang() === 'en'"
        [class.text-white]="currentLang() !== 'en'"
        [class.opacity-40]="currentLang() !== 'en'"
        class="group-hover:opacity-100 transition-opacity"
      >
        EN
      </span>
    </button>
  `,
})
export class LanguageSelectorPillComponent {
  currentLang = input<'es' | 'en'>('es');
  langChange = output<'es' | 'en'>();

  get nextLang(): 'es' | 'en' {
    return this.currentLang() === 'es' ? 'en' : 'es';
  }

  ariaLabel(): string {
    return `Idioma: ${this.currentLang().toUpperCase()} - Cambiar a ${this.nextLang.toUpperCase()}`;
  }

  toggleLang(): void {
    this.langChange.emit(this.nextLang);
  }
}
