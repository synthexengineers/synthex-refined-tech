import { Component, ChangeDetectionStrategy, ElementRef, viewChild, afterNextRender, input, output } from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'st-magnetic-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      #btn
      [type]="type()"
      [disabled]="disabled()"
      (click)="onClick.emit($event)"
      class="px-4 py-2.5 rounded-lg bg-slateSurface text-white border border-slateBorder text-sm font-medium hover:border-pistachio transition-colors relative cursor-pointer font-sans inline-flex items-center justify-center gap-2 select-none shadow-sm active:scale-95"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class MagneticButtonComponent {
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  strength = input<number>(0.35);
  onClick = output<MouseEvent>();

  btnRef = viewChild<ElementRef<HTMLButtonElement>>('btn');

  constructor() {
    afterNextRender(() => {
      const el = this.btnRef()?.nativeElement;
      if (!el) return;

      const xTo = gsap.quickTo(el, 'x', { duration: 0.3, ease: 'power2.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power2.out' });

      el.addEventListener('mousemove', (e: MouseEvent) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        const x = (e.clientX - (left + width / 2)) * this.strength();
        const y = (e.clientY - (top + height / 2)) * this.strength();
        xTo(x);
        yTo(y);
      });

      el.addEventListener('mouseleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }
}
