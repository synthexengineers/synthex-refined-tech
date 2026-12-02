import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'st-icon-box',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      [style.width.px]="size()"
      [style.height.px]="size()"
      class="rounded-xl bg-pistachio flex items-center justify-center shadow-sm"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" [style.width.px]="size() * 0.6" [style.height.px]="size() * 0.6" aria-hidden="true">
        <g stroke="#111111" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="translate(41, 56)">
          <polyline points="40,24 14,46 40,68" />
          <line x1="53" y1="72" x2="69" y2="20" />
          <polyline points="82,24 108,46 82,68" />
        </g>
      </svg>
    </div>
  `,
})
export class ManifestoIconBoxComponent {
  size = input<number>(40);
}
