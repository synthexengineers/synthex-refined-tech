# Memoria Técnica y Gobernanza: Synthex Refined Tech (`brand/synthex-refined-tech/`)

## 1. Ámbito, Jerarquía y Misión
- **Ámbito Exclusivo:** Este archivo regula **EXCLUSIVAMENTE el directorio `brand/synthex-refined-tech/` y sus subcarpetas**.
- **Jerarquía Piramidal:** Subordinado directamente a [`brand/AGENTS.md`](file:///a:/Daniel/Documents/Proyectos/synthex/brand/AGENTS.md) (Nivel 2) y a la memoria raíz [`./AGENTS.md`](file:///a:/Daniel/Documents/Proyectos/synthex/AGENTS.md) (Nivel 1).
- **Misión:** Almacén canónico de tokens de diseño, componentes UI modulares multi-framework (Angular 19+, React 19+, HTML/Tailwind) y animaciones cinemáticas GSAP en arquitectura "copiar y pegar" (1 ID, 1 carpeta por tecnología), exportable como paquete canónico `@synthex/refined-tech` para todo el monorepo con catálogo interactivo vivo en **Astro** y motor de sincronización automática.
- **Skill Especializada:** Gobernado mediante [`.agents/skills/synthex-refined-tech-manager/`](file:///a:/Daniel/Documents/Proyectos/synthex/.agents/skills/synthex-refined-tech-manager/SKILL.md).
- **Fuente de Verdad Absoluta:**
  - Guía de Estilo: [`vault/Arquitecturas/Synthex - Sistema de Diseño y Guía de Estilo Visual.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Arquitecturas/Synthex%20-%20Sistema%20de%20Dise%C3%B1o%20y%20Gu%C3%ADa%20de%20Estilo%20Visual.md)
  - Arquitectura Técnica: [`vault/Arquitecturas/Synthex Refined Tech - Arquitectura de Librería y Catálogo de Componentes.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Arquitecturas/Synthex%20Refined%20Tech%20-%20Arquitectura%20de%20Librer%C3%ADa%20y%20Cat%C3%A1logo%20de%20Componentes.md)
  - Proyecto Vault: [`vault/Proyectos/Synthex Refined Tech.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Proyectos/Synthex%20Refined%20Tech.md)
  - Plan de Implementación: [`vault/Planes/Synthex Refined Tech - Plan de Implementación y Catálogo.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Planes/Synthex%20Refined%20Tech%20-%20Plan%20de%20Implementaci%C3%B3n%20y%20Cat%C3%A1logo.md)
  - Tokens Maestros: [`brand/02-guidelines/tokens.json`](file:///a:/Daniel/Documents/Proyectos/synthex/brand/02-guidelines/tokens.json)

---

## 2. Estructura Interna del Repositorio

```
brand/synthex-refined-tech/
├── AGENTS.md                  # Esta memoria viva de gobernanza técnica
├── README.md                  # Documentación de integración y consumo
├── package.json               # Configuración oficial de paquete exportable @synthex/refined-tech
├── astro.config.mjs           # Integraciones oficiales Astro
├── tsconfig.json              # Configuración TypeScript estricta
├── registry/                  # Catálogo canónico de componentes
│   ├── schema.json            # JSON Schema formal del registro
│   └── components.json        # Registro JSON con identificadores cruzados y disponibilidad
├── tokens/                    # Tokens de diseño en código
│   ├── index.ts               # Constantes tipadas en TypeScript (colors, fonts, radii, shadows)
│   ├── refined-tech.css       # Variables CSS personalizadas (:root)
│   ├── tailwind-preset.js     # Configuración compartida de Tailwind (ES Module)
│   └── tailwind-preset.d.ts   # Tipado estricto del preset de Tailwind
├── scripts/                   # Automatización y sincronización
│   ├── sync-components.js     # Motor de auto-detección y regeneración de barriles
│   └── dev.js                 # Runner unificado de desarrollo con hot-syncing
└── src/                       # Aplicación de Catálogo y Librería Modular
    ├── index.ts               # Punto de entrada raíz de la librería @synthex/refined-tech
    ├── content/               # Content Collections validadas con Zod
    ├── layouts/               # Layouts limpios (CatalogLayout.astro)
    ├── components/
    │   ├── core/              # Componentes del visor (Navbar, SelectorFramework, Card)
    │   └── library/           # Componentes modulares ("1 ID, 1 carpeta por tecnología")
    │       ├── angular/       # Barril auto-generado de componentes Angular 19+
    │       ├── react/         # Barril auto-generado de componentes React 19+
    │       └── <slug>/
    │           ├── meta.json  # Metadatos del componente (ID canónico, descripción)
    │           ├── html/      # Snippet HTML + Tailwind
    │           ├── angular/   # Componente Standalone Angular 19+
    │           ├── react/     # Componente React (TSX)
    │           └── gsap/      # Módulo/script GSAP (si aplica)
    └── pages/
        └── index.astro        # Catálogo interactivo con selector de framework y filtro
```

---

## 3. Reglas de Oro de los Componentes y Registro

1. **Arquitectura "1 Componente = 1 ID Canónico + 1 Carpeta por Tecnología":**
   - Cada componente tiene exactamente un identificador formal (ej. `SRT-BTN-01`, `SRT-TMR-01`, `SRT-GSAP-PRE01`).
   - El código se estructura por subcarpetas de tecnología (`angular/`, `react/`, `html/`, `gsap/`) dentro de `src/components/library/<slug>/`.
   - Cobertura completa: Los 21 componentes cuentan con implementaciones nativas en Angular 19+ y React 19+, más snippets HTML puros con clases Tailwind.
2. **Doble Selector Desacoplado en Navbar (Tier 1: Búsqueda y Tecnología | Tier 2: Categorías):**
   - El Navbar del catálogo organiza los controles en dos niveles amplios y sin apilamiento:
     - **Tier 1:** Buscador reactivo amplio + Selector de Tecnología (`Todas` activa por defecto, `Angular`, `React`, `HTML`).
     - **Tier 2:** Filtro por Categorías con scroll fluido (`Todas`, `Acciones`, `Entradas`, `Datos`, `Navegación`, `Feedback`, `Tarjetas & Bento`, `Animaciones GSAP`).
   - Al filtrar por tecnología, se muestran exclusivamente los componentes disponibles para ella; al seleccionar una tecnología específica, se adaptan los snippets copiables.
3. **Disposición Bento y Footer Anclado al Fondo:**
   - La cuadrícula de previsualización opera en formato Bento modular, donde componentes anchos (`table-ledger-row`, `gsap-footer-bounce`, `gsap-preloader`, `magic-link-card`) pueden ocupar 2 columnas (`col-span-1 md:col-span-2`).
   - El lienzo de previsualización utiliza `flex-1` para ocupar todo el espacio vertical disponible.
   - El footer de la tarjeta con los botones de copiado incorpora `mt-auto`, garantizando que quede **siempre pegado al ras inferior** de la tarjeta independientemente de la altura de los componentes vecinos.
4. **Directiva de Tipografía Generosa y Legibilidad (Cero Letras Microscópicas):**
   - Prohibido el uso de tamaños de fuente microscópicos (<12-13px). Títulos de componentes en `text-sm`/`text-base`, etiquetas en `text-xs font-mono`, cuerpos en `text-sm` y botones de copia confortables en `text-xs font-mono px-2.5 py-1.5`.
5. **Animaciones Cinemáticas con Recarga Explícita y Metamorfosis Vectorial Oficial:**
   - Toda animación dispone de un botón visible de recarga (`Recargar animación`) para reproducirse bajo demanda sin depender de eventos de scroll poco intuitivos en la cuadrícula.
   - El preloader cinemático (`SRT-GSAP-PRE01`) extrae fielmente la metamorfosis geométrica con `MorphSVGPlugin` de [`brand/landing/src/components/Preloader.astro`](file:///a:/Daniel/Documents/Proyectos/synthex/brand/landing/src/components/Preloader.astro).
6. **Erradicación Total de Clichés de IA y Logotipo Oficial Canónico:**
   - Prohibido el uso de puntos parpadeantes (`animate-ping`), halos desmedidos o pseudo-telemetría decorativa vacía.
   - Prohibido simular el isotipo con texto; usar siempre el vector canónico de `brand/01-identity/vectors/`.
7. **Prohibición Absoluta de Mostrar IDs en la Interfaz del Catálogo (Mandatorio):**
   - En las tarjetas visuales del catálogo queda terminantemente prohibido mostrar identificadores como `SRT-SWT-01`, `SRT-BTN-01` o cualquier otro código interno. Los IDs residen exclusivamente en los metadatos (`meta.json`, `components.json`) para gobernanza de la IA y el registro de arquitectura, pero jamás deben ensuciar visualmente las cabeceras de las tarjetas ni la interfaz.
8. **Interactividad Real Obligatoria en Previsualizaciones:**
   - Todo componente del catálogo debe ser plenamente funcional e interactivo (el selector de workspace debe desplegar el menú y conmutar de empresa, el cronómetro debe correr/pausar, los toggles alternar estado, los badges ciclar condiciones y los botones magnéticos reaccionar al cursor). Queda prohibido renderizar componentes estáticos o maquetas inertes.
9. **Desarrollo Guiado por Pruebas (TDD Estricto para Todo):**
   - Toda interacción, cambio de estado, exportación o corrección se rige bajo el ciclo Red -> Green -> Refactor con pruebas automatizadas en `tests/` ejecutadas mediante Vitest (`npm test`), asegurando que la suite completa permanezca en verde antes de dar por concluida la tarea.
10. **Exportación Modular Oficial del Paquete `@synthex/refined-tech`:**
    - El paquete expone sub-rutas oficiales en `package.json`:
      - `@synthex/refined-tech`: Punto de entrada raíz (`tokens`, `registry`, `AngularComponents`, `ReactComponents`).
      - `@synthex/refined-tech/angular`: Componentes standalone de Angular 19+.
      - `@synthex/refined-tech/react`: Componentes tipados de React 19+.
      - `@synthex/refined-tech/tokens`: Constantes TypeScript (`colors`, `fonts`, `radii`, `shadows`, `borders`).
      - `@synthex/refined-tech/css`: Archivo CSS con variables de diseño (:root).
      - `@synthex/refined-tech/tailwind-preset`: Preset compartido de Tailwind CSS.
      - `@synthex/refined-tech/registry`: Metadatos del registro JSON.
11. **Sincronización Automática en Tiempo Real y Actualización Viva:**
    - El script `scripts/sync-components.js` escanea `src/components/library/` y regenera de forma atómica los barriles `angular/index.ts`, `react/index.ts` y el registro `components.json`.
    - Se invoca automáticamente en `predev`, `prebuild` y `pretest`.
    - En desarrollo (`npm run dev`), el vigilante nativo detecta adiciones o modificaciones de componentes y resincroniza en caliente.
    - Gracias al enlace simbólico del monorepo (`node_modules/@synthex/refined-tech`), los proyectos consumidores (`brand/landing`, `synthex-gym-erp/web`, `synthex-ledger/web`) reciben actualizaciones inmediatas sin pasos intermedios de compilación ni publicación.
12. **Alineación Obligatoria con Estándares de UI de la Marca (Vault) y Cero Clases Arbitrarias:**
    - Todo componente, plantilla, snippet y tarjeta del catálogo debe satisfacer con exactitud matemática los tokens canónicos definidos en [`vault/Arquitecturas/Synthex - Sistema de Diseño y Guía de Estilo Visual.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Arquitecturas/Synthex%20-%20Sistema%20de%20Dise%C3%B1o%20y%20Gu%C3%ADa%20de%20Estilo%20Visual.md).
    - Queda terminantemente prohibido utilizar clases arbitrarias de tipografía (`text-[10px]`, `text-[11px]`, etc.) o valores hexadecimales aislados (`text-[#...]`, `bg-[#...]`, `border-[#...]`). Todo elemento debe expresarse mediante los tokens oficiales de Synthex Refined Tech (`bg-charcoal`, `bg-charcoal-card`, `bg-charcoal-surface`, `bg-slateSurface`, `border-slateBorder`, `bg-pistachio`, `text-muted`, `text-snow`, etc.).

---

## 4. Historial de Decisiones y Lecciones Aprendidas

- **2026-10-07 (Ampliación del Catálogo a 21 Componentes, Previsualizaciones Dinámicas y TypeScript Estricto en Astro):**
  - **Sincronización de Snippets HTML:** El sincronizador `scripts/sync-components.js` requiere estrictamente la convención de nombrado `html/snippet.html` en cada componente para extraer e inyectar automáticamente el markup en los metadatos y en `registry/components.json`.
  - **Previsualización Bento de Componentes Nuevos:** Al incorporar componentes al registro, debe extenderse de inmediato el árbol condicional de renderizado en `src/pages/index.astro` para evitar lienzos vacíos en el visor.
  - **Aislamiento de Tipos en TypeScript para Scripts Astro:** En funciones y manejadores de eventos anidados dentro de `<script>` en Astro, almacenar siempre referencias constantes no-nulas verificadas (`const elTrigger = trigger; const elMenu = menu;`) para garantizar que `astro check` no reporte errores `ts(18047)`.


