import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { AnimatedDropdown } from '../src/components/library/animated-dropdown/react/AnimatedDropdown';

const sampleItems = [
  { value: 'es-hu', label: 'Huelva' },
  { value: 'es-ma', label: 'Málaga' },
  { value: 'es-co', label: 'Córdoba' },
];

describe('AnimatedDropdown React', () => {
  it('renderiza sus atributos SVG sin propiedades inválidas de React', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    renderToString(
      <AnimatedDropdown
        items={[{ value: 'huelva', label: 'Huelva' }]}
        value="huelva"
        onChange={() => undefined}
      />
    );

    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it('mantiene retrocompatibilidad por defecto (searchable=false) sin input de búsqueda', () => {
    const html = renderToString(
      <AnimatedDropdown
        items={sampleItems}
        value="es-hu"
        onChange={() => undefined}
      />
    );

    expect(html).toContain('Huelva');
    expect(html).toContain('Málaga');
    expect(html).not.toContain('type="search"');
    expect(html).not.toContain('Sin resultados');
  });

  it('renderiza input de búsqueda y contenedor scrollable cuando searchable={true}', () => {
    const html = renderToString(
      <AnimatedDropdown
        items={sampleItems}
        value={null}
        onChange={() => undefined}
        searchable={true}
      />
    );

    expect(html).toContain('<input');
    expect(html).toContain('type="search"');
    expect(html).toContain('placeholder="Buscar..."');
    expect(html).toContain('max-h-64');
    expect(html).toContain('overflow-y-auto');
    expect(html).not.toContain('Sin resultados');
  });

  it('permite personalizar searchPlaceholder cuando searchable={true}', () => {
    const html = renderToString(
      <AnimatedDropdown
        items={sampleItems}
        value={null}
        onChange={() => undefined}
        searchable={true}
        searchPlaceholder="Filtrar provincia..."
      />
    );

    expect(html).toContain('placeholder="Filtrar provincia..."');
    expect(html).toContain('aria-label="Filtrar provincia..."');
  });

  it('muestra "Sin resultados" cuando searchable={true} y no hay coincidencias', () => {
    const html = renderToString(
      <AnimatedDropdown
        items={[]}
        value={null}
        onChange={() => undefined}
        searchable={true}
      />
    );

    expect(html).toContain('Sin resultados');
    expect(html).toContain('text-xs text-muted px-3.5 py-2.5');
  });

  it('no utiliza clases arbitrarias de Tailwind en el marcado renderizado', () => {
    const html = renderToString(
      <AnimatedDropdown
        items={sampleItems}
        value="es-ma"
        onChange={() => undefined}
        searchable={true}
      />
    );

    expect(html).not.toMatch(/\b[a-z-]+-\[[^\]]+\]/);
  });

  it('respeta placeholder personalizado, header vacío y estado disabled', () => {
    const html = renderToString(
      <AnimatedDropdown
        items={sampleItems}
        value={null}
        onChange={() => undefined}
        placeholder="Elige ciudad..."
        header=""
        disabled={true}
        searchable={true}
      />
    );

    expect(html).toContain('Elige ciudad...');
    expect(html).toContain('disabled=""');
    expect(html).not.toContain('Opciones Disponibles');
  });
});
