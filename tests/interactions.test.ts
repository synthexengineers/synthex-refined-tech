import { describe, it, expect, beforeEach } from 'vitest';

// 1. Lógica del Selector de Workspace
export interface Workspace {
  id: string;
  name: string;
  isMain?: boolean;
}

export class WorkspaceSwitcherManager {
  private workspaces: Workspace[];
  private currentWorkspace: Workspace;
  private isOpen: boolean = false;

  constructor(workspaces: Workspace[]) {
    this.workspaces = workspaces;
    this.currentWorkspace = workspaces[0];
  }

  toggle(): boolean {
    this.isOpen = !this.isOpen;
    return this.isOpen;
  }

  open(): void {
    this.isOpen = true;
  }

  close(): void {
    this.isOpen = false;
  }

  getState(): { isOpen: boolean; current: Workspace; list: Workspace[] } {
    return {
      isOpen: this.isOpen,
      current: this.currentWorkspace,
      list: this.workspaces,
    };
  }

  select(id: string): Workspace | null {
    const found = this.workspaces.find((w) => w.id === id);
    if (found) {
      this.currentWorkspace = found;
      this.isOpen = false;
      return found;
    }
    return null;
  }
}

// 2. Lógica del Cronómetro / Timer
export class TimerManager {
  private seconds: number;
  private isPaused: boolean;

  constructor(initialTime: string = '01:42:18') {
    const parts = initialTime.split(':').map(Number);
    this.seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
    this.isPaused = false;
  }

  togglePause(): boolean {
    this.isPaused = !this.isPaused;
    return this.isPaused;
  }

  tick(): string {
    if (!this.isPaused) {
      this.seconds++;
    }
    return this.getFormattedTime();
  }

  getFormattedTime(): string {
    const h = String(Math.floor(this.seconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((this.seconds % 3600) / 60)).padStart(2, '0');
    const s = String(this.seconds % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  getIsPaused(): boolean {
    return this.isPaused;
  }
}

// 3. Reglas de Presentación de la Tarjeta del Catálogo
export function renderCardHeader(componentName: string, includeId: boolean = false, id: string = ''): string {
  if (includeId) {
    return `<div class="card-header"><h3>${componentName}</h3><span>${id}</span></div>`;
  }
  return `<div class="card-header"><h3>${componentName}</h3></div>`;
}

// 4. Lógica de Badge de Estado Cíclico
export class StatusBadgeManager {
  private states = [
    { label: 'Ledger Sellado', color: '#E0F9B5' },
    { label: 'En Verificación', color: '#FBBF24' },
    { label: 'Transmitido AEAT', color: '#38BDF8' },
  ];
  private currentIndex: number = 0;

  cycle(): { label: string; color: string } {
    this.currentIndex = (this.currentIndex + 1) % this.states.length;
    return this.getCurrent();
  }

  getCurrent(): { label: string; color: string } {
    return this.states[this.currentIndex];
  }
}

// SUITE DE TESTS TDD
describe('Synthex Refined Tech: Pruebas de Interacciones y Directivas', () => {
  describe('Workspace Switcher', () => {
    let switcher: WorkspaceSwitcherManager;
    const initialList: Workspace[] = [
      { id: 'synthex', name: 'Synthex Matriz', isMain: true },
      { id: 'filial-de', name: 'Synthex GmbH (Alemania)' },
      { id: 'synthex-ledger', name: 'Synthex Ledger Corp' },
    ];

    beforeEach(() => {
      switcher = new WorkspaceSwitcherManager(initialList);
    });

    it('debe inicializarse cerrado y con la empresa principal seleccionada', () => {
      const state = switcher.getState();
      expect(state.isOpen).toBe(false);
      expect(state.current.name).toBe('Synthex Matriz');
    });

    it('debe alternar el estado abierto/cerrado al invocar toggle', () => {
      expect(switcher.toggle()).toBe(true);
      expect(switcher.getState().isOpen).toBe(true);
      expect(switcher.toggle()).toBe(false);
      expect(switcher.getState().isOpen).toBe(false);
    });

    it('debe cambiar de workspace activo y cerrarse automáticamente al seleccionar', () => {
      switcher.open();
      expect(switcher.getState().isOpen).toBe(true);

      const selected = switcher.select('filial-de');
      expect(selected?.name).toBe('Synthex GmbH (Alemania)');
      expect(switcher.getState().current.id).toBe('filial-de');
      expect(switcher.getState().isOpen).toBe(false);
    });

    it('debe poder cerrarse al hacer clic fuera (close)', () => {
      switcher.open();
      expect(switcher.getState().isOpen).toBe(true);
      switcher.close();
      expect(switcher.getState().isOpen).toBe(false);
    });
  });

  describe('Timer Widget', () => {
    it('debe pausar y reanudar el cronómetro correctamente', () => {
      const timer = new TimerManager('01:42:18');
      expect(timer.getIsPaused()).toBe(false);

      expect(timer.togglePause()).toBe(true);
      expect(timer.getIsPaused()).toBe(true);

      // Si está pausado, tick no incrementa
      expect(timer.tick()).toBe('01:42:18');

      // Reanudar
      timer.togglePause();
      expect(timer.tick()).toBe('01:42:19');
    });
  });

  describe('Badge de Estado Interactivo', () => {
    it('debe ciclar correctamente entre los estados operativos técnicos', () => {
      const badge = new StatusBadgeManager();
      expect(badge.getCurrent().label).toBe('Ledger Sellado');

      const next1 = badge.cycle();
      expect(next1.label).toBe('En Verificación');

      const next2 = badge.cycle();
      expect(next2.label).toBe('Transmitido AEAT');

      const next3 = badge.cycle();
      expect(next3.label).toBe('Ledger Sellado');
    });
  });

  describe('Directiva de Tarjetas del Catálogo (Sin IDs visibles)', () => {
    it('la cabecera de la tarjeta NO debe incluir identificadores tipo SRT-XXX-XX', () => {
      const headerHtml = renderCardHeader('Selector de Workspace Multi-Empresa', false);
      expect(headerHtml).not.toContain('SRT-SWT-01');
      expect(headerHtml).not.toContain('SRT-');
      expect(headerHtml).toContain('Selector de Workspace Multi-Empresa');
    });

    it('ningún identificador como SRT-SWT-01 o SRT-BTN-01 debe estar presente en las tarjetas generadas', () => {
      const componentNames = [
        'Botón Primario Pistacho',
        'Selector de Workspace Multi-Empresa',
        'Widget de Cronómetro Monospace',
        'Fila de Ledger Criptográfico',
      ];
      componentNames.forEach((name) => {
        const rendered = renderCardHeader(name, false);
        expect(rendered).not.toMatch(/SRT-[A-Z]+-\d+/);
      });
    });
  });

  describe('Cobertura Total de Previews en el Catálogo SRT (index.astro)', () => {
    it('todos los 27 componentes del registro deben tener una previsualización definida en index.astro', async () => {
      const fs = await import('fs');
      const path = await import('path');
      const indexPath = path.resolve(__dirname, '../src/pages/index.astro');
      const indexContent = fs.readFileSync(indexPath, 'utf-8');

      const registryPath = path.resolve(__dirname, '../registry/components.json');
      const registry = JSON.parse(fs.readFileSync(registryPath, 'utf-8'));

      expect(registry.components.length).toBeGreaterThanOrEqual(27);

      for (const comp of registry.components) {
        const slugPattern = `'${comp.slug}'`;
        expect(
          indexContent.includes(slugPattern),
          `El componente ${comp.slug} (${comp.name}) no tiene caso de previsualización en index.astro`
        ).toBe(true);
      }
    });
  });
});


