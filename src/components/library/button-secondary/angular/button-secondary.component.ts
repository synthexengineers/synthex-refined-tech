import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'st-button-secondary',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      (click)="onClick.emit($event)"
      class="bg-[#1E1E1E] text-white border border-[#2A2A2A] hover:bg-[#2A2A2A] hover:border-[#3A3A3A] disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-md font-medium text-xs transition-colors shadow-sm inline-flex items-center justify-center gap-1.5 cursor-pointer font-sans"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonSecondaryComponent {
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  onClick = output<MouseEvent>();
}
