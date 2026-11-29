import fs from 'node:fs';
import path from 'node:path';
import {
  createEnvironmentInjector,
  ElementRef,
  EnvironmentInjector,
  runInInjectionContext,
  signal,
} from '@angular/core';
import { parseTemplate } from '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { AnimatedDropdownComponent } from '../src/components/library/animated-dropdown/angular/animated-dropdown.component';
import {
  type DropdownItem,
  filterDropdownItems,
  normalizeDropdownSearch,
} from '../src/components/library/animated-dropdown/shared/dropdown-filter';

const dropdownItems: DropdownItem[] = [
  { value: 'es-ma', label: 'Málaga' },
  { value: 'es-av', label: 'Ávila' },
  { value: 'es-es', label: 'España Península' },
  { value: 42, label: 'Factura Cuarenta y Dos' },
  { value: 'fr-ga', label: 'Garçon Café', disabled: true },
  { value: null, label: 'Todas las sedes' },
];

describe('AnimatedDropdown Searchable (Fase 1)', () => {
  describe('Lógica compartida de normalización y filtrado', () => {
    it('normaliza mayúsculas y diacríticos correctamente', () => {
      expect(normalizeDropdownSearch('ÁÉÍÓÚÜÑç')).toBe('aeiouunc');
      expect(normalizeDropdownSearch('Málaga (España)')).toBe('malaga (espana)');
    });

    it('devuelve todos los items si la consulta está vacía o solo tiene espacios', () => {
      expect(filterDropdownItems(dropdownItems, '')).toEqual(dropdownItems);
      expect(filterDropdownItems(dropdownItems, '   ')).toEqual(dropdownItems);
    });

    it('filtra de manera insensible a mayúsculas y tildes por item.label', () => {
      const byAccent = filterDropdownItems(dropdownItems, 'malaga');
      expect(byAccent).toEqual([{ value: 'es-ma', label: 'Málaga' }]);

      const byUppercase = filterDropdownItems(dropdownItems, 'AVILA');
      expect(byUppercase).toEqual([{ value: 'es-av', label: 'Ávila' }]);

      const byEnie = filterDropdownItems(dropdownItems, 'espana');
      expect(byEnie).toEqual([{ value: 'es-es', label: 'España Península' }]);

      const byCedilla = filterDropdownItems(dropdownItems, 'garcon cafe');
      expect(byCedilla).toEqual([{ value: 'fr-ga', label: 'Garçon Café', disabled: true }]);
    });

    it('filtra también por String(item.value) de forma insensible a mayúsculas y tildes', () => {
      const byStringCode = filterDropdownItems(dropdownItems, 'ES-AV');
      expect(byStringCode).toEqual([{ value: 'es-av', label: 'Ávila' }]);

      const byNumericValue = filterDropdownItems(dropdownItems, '42');
      expect(byNumericValue).toEqual([{ value: 42, label: 'Factura Cuarenta y Dos' }]);
    });

    it('devuelve un array vacío cuando no hay coincidencias y evita falsos positivos con null', () => {
      expect(filterDropdownItems(dropdownItems, 'inexistente')).toEqual([]);
      expect(filterDropdownItems(dropdownItems, 'null')).toEqual([]);
      expect(filterDropdownItems([{ value: 'only-val', label: undefined as unknown as string }], 'only-val')).toHaveLength(1);
    });
  });

  describe('Componente Angular AnimatedDropdownComponent', () => {
    const createComponent = () => {
      const contains = (node: unknown) => node === 'inside-node';
      const hostEl = new ElementRef({ contains });
      const envInjector = createEnvironmentInjector(
        [{ provide: ElementRef, useValue: hostEl }],
        null as unknown as EnvironmentInjector,
      );
      const component = runInInjectionContext(
        envInjector,
        () => new AnimatedDropdownComponent(),
      );
      return { component, envInjector };
    };

    it('mantiene valores por defecto retrocompatibles para searchable y searchPlaceholder', () => {
      const { component, envInjector } = createComponent();
      expect(component.searchable()).toBe(false);
      expect(component.searchPlaceholder()).toBe('Buscar...');
      expect(component.searchQuery()).toBe('');
      expect(component.isOpen()).toBe(false);
      envInjector.destroy();
    });

    it('filtra insensible a tildes y mayúsculas, soporta estado sin resultados y selecciona el item filtrado', () => {
      const { component, envInjector } = createComponent();
      (component as unknown as { items: ReturnType<typeof signal<DropdownItem[]>> }).items = signal(dropdownItems);
      (component as unknown as { searchable: ReturnType<typeof signal<boolean>> }).searchable = signal(true);

      component.toggle();
      expect(component.isOpen()).toBe(true);

      component.onSearchInput({ target: { value: 'ESPANA' } } as unknown as Event);
      expect(component.searchQuery()).toBe('ESPANA');
      expect(component.filteredItems()).toEqual([{ value: 'es-es', label: 'España Península' }]);

      component.onSearchInput({ target: { value: 'sin-coincidencia' } } as unknown as Event);
      expect(component.filteredItems()).toEqual([]);

      component.onSearchInput({ target: { value: 'malaga' } } as unknown as Event);
      const filtered = component.filteredItems();
      expect(filtered).toEqual([{ value: 'es-ma', label: 'Málaga' }]);

      component.selectItem(filtered[0]);
      expect(component.value()).toBe('es-ma');
      expect(component.selectedLabel()).toBe('Málaga');
      expect(component.isOpen()).toBe(false);
      expect(component.searchQuery()).toBe('');
      expect(component.filteredItems()).toEqual(dropdownItems);
      envInjector.destroy();
    });

    it('no selecciona items deshabilitados y limpia la búsqueda al cerrar por toggle o clic exterior', () => {
      const { component, envInjector } = createComponent();
      (component as unknown as { items: ReturnType<typeof signal<DropdownItem[]>> }).items = signal(dropdownItems);
      (component as unknown as { searchable: ReturnType<typeof signal<boolean>> }).searchable = signal(true);

      component.toggle();
      component.onSearchInput({ target: { value: 'garcon' } } as unknown as Event);
      component.selectItem({ value: 'fr-ga', label: 'Garçon Café', disabled: true });
      expect(component.value()).toBeNull();
      expect(component.isOpen()).toBe(true);

      component.toggle();
      expect(component.isOpen()).toBe(false);
      expect(component.searchQuery()).toBe('');

      component.toggle();
      component.onSearchInput({ target: { value: 'avila' } } as unknown as Event);
      component.onClickOutside({ target: 'outside-node' } as unknown as MouseEvent);
      expect(component.isOpen()).toBe(false);
      expect(component.searchQuery()).toBe('');
      envInjector.destroy();
    });

    it('mantiene la lista completa cuando searchable es false aunque exista texto en searchQuery', () => {
      const { component, envInjector } = createComponent();
      (component as unknown as { items: ReturnType<typeof signal<DropdownItem[]>> }).items = signal(dropdownItems);
      component.onSearchInput({ target: { value: 'malaga' } } as unknown as Event);

      expect(component.searchable()).toBe(false);
      expect(component.filteredItems()).toEqual(dropdownItems);
      expect(component.selectedLabel()).toBe('Todas las sedes');
      component.value.set('inexistente');
      expect(component.selectedLabel()).toBe('');

      component.onSearchInput({ target: null } as unknown as Event);
      expect(component.searchQuery()).toBe('');

      (component as unknown as { disabled: ReturnType<typeof signal<boolean>> }).disabled = signal(true);
      component.toggle();
      expect(component.isOpen()).toBe(false);

      (component as unknown as { disabled: ReturnType<typeof signal<boolean>> }).disabled = signal(false);
      component.toggle();
      component.onClickOutside({ target: 'inside-node' } as unknown as MouseEvent);
      expect(component.isOpen()).toBe(true);
      envInjector.destroy();
    });

    it('tiene plantilla Angular válida, sin clases arbitrarias, con stopPropagation, scroll y Sin resultados', () => {
      const angularPath = path.resolve(
        __dirname,
        '../src/components/library/animated-dropdown/angular/animated-dropdown.component.ts',
      );
      const source = fs.readFileSync(angularPath, 'utf8');
      const templateMatch = source.match(/template:\s*`([\s\S]*?)`,\s*\n\s*\}\)/);
      expect(templateMatch).not.toBeNull();

      const template = templateMatch![1];
      const parsed = parseTemplate(template, angularPath);
      expect(parsed.errors ?? []).toEqual([]);

      expect(template).toContain('type="search"');
      expect(template).toContain('(click)="$event.stopPropagation()"');
      expect(template).toContain('px-3 py-2');
      expect(template).toContain('max-h-64 overflow-y-auto');
      expect(template).toContain('Sin resultados');
      expect(template).toContain('text-xs text-muted px-3.5 py-2.5');
      expect(template).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);
    });
  });

  describe('Contrato de código fuente React AnimatedDropdown.tsx', () => {
    it('incluye stopPropagation en el input, scroll max-h-64 y cero clases arbitrarias', () => {
      const reactPath = path.resolve(
        __dirname,
        '../src/components/library/animated-dropdown/react/AnimatedDropdown.tsx',
      );
      const source = fs.readFileSync(reactPath, 'utf8');

      expect(source).toContain('searchable?: boolean');
      expect(source).toContain('searchPlaceholder?: string');
      expect(source).toContain('type="search"');
      expect(source).toContain('onClick={(e) => e.stopPropagation()}');
      expect(source).toContain('px-3 py-2');
      expect(source).toContain('max-h-64 overflow-y-auto');
      expect(source).toContain('Sin resultados');
      expect(source).toContain('text-xs text-muted px-3.5 py-2.5');
      expect(source).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);
    });
  });
});
