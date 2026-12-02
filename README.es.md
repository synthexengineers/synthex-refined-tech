<p align="center">
  <img src="assets/banner.svg" alt="Synthex Refined Tech - Tokens de diseño, primitivas UI multi-framework y animaciones GSAP" width="100%" />
</p>

<h1 align="center">Synthex Refined Tech</h1>

<p align="center">
  Tokens de diseño, primitivas UI multi-framework y animaciones GSAP
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-E0F9B5?style=flat-square&labelColor=111111" alt="Licencia MIT" /></a>
  <a href="https://www.npmjs.com/package/@synthex-engineers/refined-tech"><img src="https://img.shields.io/npm/v/@synthex-engineers/refined-tech?style=flat-square&labelColor=111111&color=E0F9B5" alt="Versión en NPM" /></a>
  <a href="https://github.com/synthexengineers/synthex-refined-tech/issues"><img src="https://img.shields.io/github/issues/synthexengineers/synthex-refined-tech?style=flat-square&labelColor=111111&color=2A2A2A" alt="Incidencias abiertas" /></a>
  <a href="https://synthex-refined-tech.netlify.app"><img src="https://img.shields.io/badge/Catálogo%20Vivo-En%20Línea-111111?style=flat-square&labelColor=E0F9B5" alt="Catálogo en línea" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> | <strong>Español</strong>
</p>

---

## Descripción General

**Synthex Refined Tech** (`@synthex-engineers/refined-tech`) es un sistema de diseño y librería de componentes multi-framework de código abierto mantenido por [Synthex Engineers](https://github.com/synthexengineers).

Proporciona tokens de diseño canónicos, configuración compartida de Tailwind CSS, variables CSS, primitivas de interfaz accesibles para **Angular 19+**, **React 19+**, **Astro** y **HTML/Tailwind**, además de animaciones **GSAP** adaptativas a 60 fotogramas por segundo y un catálogo interactivo.

## Características Principales

- **Paridad multi-framework:** Componentes independientes de Angular 19+ compilados con metadatos parciales de Ivy, componentes React 19+ con tipado completo, componentes nativos de Astro y fragmentos HTML/Tailwind listos para copiar.
- **Tokens Dual Editorial canónicos:** Paletas completas Oscura (`charcoal` `#111111`, `slateSurface` `#1E1E1E`, `slateBorder` `#2A2A2A`) y Clara (`canvasLight` `#F7F8F5`, `surfaceLight` `#FFFFFF`, `borderLight` `#E4E7DF`, `inkLight` `#111111`), acentos `pistachio` (`#E0F9B5` / `#D2F29D`), colores semánticos, escala tipográfica (`Outfit`, `Inter`, `JetBrains Mono`), espaciados, alturas, sombras, movimiento y breakpoints sin clases arbitrarias.
- **Portal Interactivo de Fundamentos y Componentes:** Conmuta la previsualización entre Modo Oscuro y Claro Editorial y copia tokens o snippets en un clic.
- **Primitivas GSAP adaptativas:** Componentes `Preloader`, `FooterBounceCurve`, `WavyUnderlineHeading`, `SlidingPillTabs` y `MagneticButton` con degradación automática para pantallas táctiles, iOS Safari y preferencia de movimiento reducido.
- **Registro y barriles automatizados:** Fuente única de verdad en `registry/components.json` generada por `scripts/sync-components.js`.

## Pila Tecnológica

- **Núcleo:** TypeScript 5, Angular 19+, React 19+, Astro 7, Tailwind CSS 3, GSAP 3
- **Calidad y Verificación:** Vitest, auditoría de plantillas `@angular/compiler`, `astro check`
- **Licencia:** MIT

## Inicio Rápido

### Instalación

```bash
npm install @synthex-engineers/refined-tech
```

### Uso

#### Angular 19+

```typescript
import { Component } from '@angular/core';
import {
  ButtonPrimaryComponent,
  CommandKTriggerComponent,
  CommandPaletteModalComponent,
} from '@synthex-engineers/refined-tech/angular';

@Component({
  standalone: true,
  imports: [ButtonPrimaryComponent, CommandKTriggerComponent, CommandPaletteModalComponent],
  template: `
    <st-button-primary (onClick)="open = true">Abrir Acciones</st-button-primary>
    <st-command-k-trigger (onOpen)="open = true"></st-command-k-trigger>
    <st-command-palette-modal [(visible)]="open"></st-command-palette-modal>
  `,
})
export class EjemploComponent {
  open = false;
}
```

#### React 19+

```tsx
import { useState } from 'react';
import {
  ButtonPrimary,
  CommandKTrigger,
  CommandPaletteModal,
} from '@synthex-engineers/refined-tech/react';

export function PanelEjemplo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-4">
      <ButtonPrimary onClick={() => setOpen(true)}>Abrir Acciones</ButtonPrimary>
      <CommandKTrigger onOpen={() => setOpen(true)} />
      <CommandPaletteModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
```

#### Astro

```astro
---
import {
  Preloader,
  CommandKTrigger,
  CommandPaletteModal,
  SlidingPillTabs,
  SmoothAccordion,
  FooterBounceCurve,
} from '@synthex-engineers/refined-tech/astro';
---

<Preloader />
<CommandKTrigger label="Buscar..." shortcut="⌘K" />
<CommandPaletteModal />
<SlidingPillTabs />
<SmoothAccordion />
<FooterBounceCurve />
```

#### Tokens de Diseño, Variables CSS y Configuración Tailwind

```typescript
import { colors, fonts, radii, shadows, borders, tokens } from '@synthex-engineers/refined-tech/tokens';
```

```css
@import '@synthex-engineers/refined-tech/css';
```

```javascript
// tailwind.config.mjs
import refinedTechPreset from '@synthex-engineers/refined-tech/tailwind-preset';

export default {
  presets: [refinedTechPreset],
  content: ['./src/**/*.{astro,html,ts,tsx}'],
};
```

## Puntos de Exportación

| Subruta | Descripción |
| :--- | :--- |
| `@synthex-engineers/refined-tech` | Entrada raíz (`tokens`, `colors`, `registry`) |
| `@synthex-engineers/refined-tech/angular` | Componentes independientes Angular 19+ con tipado `.d.ts` |
| `@synthex-engineers/refined-tech/react` | Componentes tipados React 19+ |
| `@synthex-engineers/refined-tech/astro` | Componentes nativos `.astro` |
| `@synthex-engineers/refined-tech/tokens` | Constantes tipadas en TypeScript |
| `@synthex-engineers/refined-tech/css` | Variables CSS personalizadas (`:root`) |
| `@synthex-engineers/refined-tech/tailwind-preset` | Configuración compartida de Tailwind CSS |
| `@synthex-engineers/refined-tech/registry` | Registro JSON del catálogo de componentes |

## Pruebas y Puertas de Calidad

Ejecuta la sincronización, la batería de pruebas, la comprobación de tipos y la compilación completa antes de abrir una solicitud de cambio:

```bash
npm run sync
npm test
npm run check
npm run build
```

## Estructura del Proyecto

```text
synthex-refined-tech/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   ├── config.yml
│   │   └── feature_request.yml
│   ├── workflows/
│   │   ├── ci.yml
│   │   └── publish.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   └── banner.svg
├── registry/
│   └── components.json
├── scripts/
│   ├── build-package.js
│   ├── dev.js
│   └── sync-components.js
├── src/
│   ├── components/
│   │   ├── core/
│   │   └── library/
│   ├── layouts/
│   ├── pages/
│   └── index.ts
├── tests/
├── tokens/
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── README.es.md
└── SECURITY.md
```

## Contribución

Las contribuciones son bienvenidas. Por favor, lee [CONTRIBUTING.md](CONTRIBUTING.md) y nuestro [Código de Conducta](CODE_OF_CONDUCT.md) antes de enviar cambios.

## Seguridad

Para reportar una vulnerabilidad de forma privada, consulta [SECURITY.md](SECURITY.md) o escribe a [synthexengineers@gmail.com](mailto:synthexengineers@gmail.com).

## Licencia

Distribuido bajo la licencia MIT. Consulta [LICENSE](LICENSE) para más detalles.

---

<p align="center">
  Desarrollado por <a href="https://synthex-engineers.netlify.app">Synthex Engineers</a> |
  <a href="https://github.com/synthexengineers">GitHub</a> |
  <a href="https://www.linkedin.com/company/synthex-engineers/">LinkedIn</a> |
  <a href="mailto:synthexengineers@gmail.com">synthexengineers@gmail.com</a>
</p>
