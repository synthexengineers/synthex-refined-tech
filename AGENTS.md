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
10. **Exportación Modular Oficial del Paquete `@synthex-engineers/refined-tech`:**
    - El paquete expone sub-rutas oficiales en `package.json` desde su compilación limpia en `dist/`:
      - `@synthex-engineers/refined-tech`: Punto de entrada raíz (`tokens`, `registry`, `AngularComponents`, `ReactComponents`).
      - `@synthex-engineers/refined-tech/angular`: Componentes standalone de Angular 19+ compilados con tipos `.d.ts`.
      - `@synthex-engineers/refined-tech/react`: Componentes tipados de React 19+ compilados con tipos `.d.ts`.
      - `@synthex-engineers/refined-tech/astro`: Componentes nativos de Astro empaquetados en `dist/astro/` con tipados.
      - `@synthex-engineers/refined-tech/tokens`: Constantes TypeScript (`colors`, `fonts`, `radii`, `shadows`, `borders`).
      - `@synthex-engineers/refined-tech/css`: Archivo CSS con variables de diseño (:root).
      - `@synthex-engineers/refined-tech/tailwind-preset`: Preset compartido de Tailwind CSS.
      - `@synthex-engineers/refined-tech/registry`: Metadatos del registro JSON.
11. **Pipeline de Empaquetado (`dist/`) y Publicación Automatizada vía Git Tag:**
    - **Librería (`dist/`):** `npm run build:lib` compila vía `tsup` y `scripts/build-package.js` generando los artefactos puros de distribución en `dist/`.
    - **Publicación a NPM Exclusivamente mediante Git Tag (Prohibido `npm publish` manual):** Queda terminantemente prohibido ejecutar `npm publish` de forma manual o aislada en local. Toda nueva versión de `@synthex-engineers/refined-tech` se publica a través de la creación y push de un **Git Tag** formal (ej. `v1.0.3` o `@synthex-engineers/refined-tech@1.0.3`), delegando la verificación y publicación en el flujo automatizado de CI/CD.
    - **Catálogo Web (`dist-catalog/`):** Desplegado en **`synthex-refined-tech.netlify.app`** mediante `netlify.toml` (`publish = "dist-catalog"`, `command = "npm run build"`), con `outDir: './dist-catalog'` en `astro.config.mjs` para evitar cualquier colisión con la librería.
    - **Desarrollo Local vs Producción:** En desarrollo local los proyectos consumidores pueden enlazar la librería con enlace simbólico / workspace, mientras que en CI/CD y Netlify consumen la versión publicada en el registro de NPM (`@synthex-engineers/refined-tech: ^1.0.0`).
12. **Alineación Obligatoria con Estándares de UI de la Marca (Vault) y Cero Clases Arbitrarias:**
    - Todo componente, plantilla, snippet y tarjeta del catálogo debe satisfacer con exactitud matemática los tokens canónicos definidos en [`vault/Arquitecturas/Synthex - Sistema de Diseño y Guía de Estilo Visual.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Arquitecturas/Synthex%20-%20Sistema%20de%20Dise%C3%B1o%20y%20Gu%C3%ADa%20de%20Estilo%20Visual.md).
    - Queda terminantemente prohibido utilizar clases arbitrarias de tipografía (`text-[10px]`, `text-[11px]`, etc.) o valores hexadecimales aislados (`text-[#...]`, `bg-[#...]`, `border-[#...]`). Todo elemento debe expresarse mediante los tokens oficiales de Synthex Refined Tech (`bg-charcoal`, `bg-charcoal-card`, `bg-charcoal-surface`, `bg-slateSurface`, `border-slateBorder`, `bg-pistachio`, `text-muted`, `text-snow`, etc.).

13. **SRT como Santo Grial de la UI y Cero Duplicación de Componentes por Texto (Mandatorio):**
    - SRT es la biblioteca canónica de primitivas universales y diseño básico de Synthex. Queda terminantemente prohibido duplicar o crear múltiples dropdowns en SRT solo porque cambie el nombre, el texto o la entidad (no crear 5 dropdowns para workspaces, roles, estados, etc.).
    - **"Desplegable con Animación Suave" (`animated-dropdown`) es la base única y universal para todos los dropdowns** del ecosistema, sustituyendo los selectores nativos (`select`).
14. **Componentes con Dominio o Lógica de Negocio Pertenecen a su App:**
    - Componentes específicos de una aplicación (como el selector de rol en Ledger, timeline de conciliación horaria o semáforo legal) residen en su aplicación respectiva (`synthex-ledger`), consumiendo las primitivas y tokens de SRT de forma minimalista (solo nombre e icono, sin textos descriptivos superfluos ni badges secundarios).
15. **Consumo Mandatorio de Botones Oficiales de SRT:**
    - Toda acción o botón interactivo en las aplicaciones consumidoras debe emplear las clases y variantes oficiales de SRT (`button-primary`, `button-secondary`, `button-outline`) según la jerarquía de la acción.

---

## 4. Historial de Decisiones y Lecciones Aprendidas

- **2026-10-13 (SRT Santo Grial de la UI, Base Universal Animated Dropdown y Prevención de Recorte):**
  - **SRT solo componentes básicos universales:** Eliminados de SRT los componentes de dominio exclusivo de Ledger (`timeline-bar` y `legal-status-banner`). El selector de perspectiva de rol se simplifica a la información básica (icono + nombre) y su lógica de negocio reside en Ledger.
  - **Desplegable con Animación Suave (`animated-dropdown`) como base universal:** Establecido como el estándar para todos los dropdowns del ecosistema. Prohibida la proliferación de dropdowns por mero cambio de texto.
  - **Prevención de corte de dropdowns en el visor:** Las tarjetas del catálogo deben permitir `overflow-visible` y elevación de `z-index: 50` al abrir menús flotantes para que ningún dropdown sea recortado por el contenedor padre.

- **2026-10-19 (Ampliación del Catálogo a 27 Componentes y Promoción Canónica desde Landing):**
  - **Promoción de 5 Componentes Canónicos:** Promovidos a la librería oficial Synthex Refined Tech:
    1. `language-selector-pill` (`SRT-NAV-02`): Selector inline pill con acento pistacho y animación ripple radial por coordenadas (`switchLanguageWithRipple`).
    2. `language-selector-dropdown` (`SRT-NAV-03`): Selector desplegable accesible con menú flotante, focus trapping y chevron animado.
    3. `client-trust-card` (`SRT-CRD-05`): Tarjeta minimalista de cliente institucional con integración del logotipo oficial de SD-M GmbH (`/brand/sd-m-logo.png`).
    4. `process-step-card` (`SRT-CRD-06`): Tarjeta de proceso en 3 pasos con número monospaced estilizado y badge contextual inferior.
    5. `solution-bento-card` (`SRT-CRD-07`): Tarjeta Bento para pilares técnicos con contenedor de icono 48x48, lista de viñetas y botón CTA con chevron interactivo.
  - **Auto-Sincronización:** Regenerados los barriles `@synthex/refined-tech/angular` y `@synthex/refined-tech/react` alcanzando 27 componentes sincronizados de forma atómica en `registry/components.json`.
  - **Windows Dynamic Import Timeout:** En suites Vitest bajo Windows (`tests/library-exports.test.ts`), la importación dinámica masiva de los 27 componentes de Angular puede superar el timeout por defecto de 5.000 ms; configurado explícitamente a 20.000 ms garantizando ejecución determinista sin falsos positivos.

- **2026-10-20 (Versión 1.0.2: Corrección Crítica de HelpTooltip, Exportación Astro de Preloader y FooterBounceCurve, y WavyUnderlineHeading Polimórfico):**
  - **Corrección Crítica de HelpTooltip (`help-tooltip`):**
    - Subsanada la causa raíz de la aparente inactividad en aplicaciones consumidoras: cuando el `tailwind.config.mjs` del consumidor no incluye la librería en `content`, las clases dinámicas de Tailwind (`group/bubble`, `group-hover/bubble:*`, `group-focus-within/bubble:*`) no se generaban en el CSS final, dejando el tooltip permanentemente invisible (`opacity: 0`, `pointer-events: none`).
    - Incorporado bloque `<style is:global>` en `HelpTooltip.astro` que garantiza por CSS puro la visibilidad y elevación de capa (`z-index: 60`, `opacity: 1`, `pointer-events: auto`, `transform: translateY(0)`) tanto en `:hover` como en `:focus-within` y estados activos (`data-state="open"` / `.is-open`), haciéndolo 100% inmune a la purga de utilidades CSS.
    - Implementada arquitectura de delegación de eventos universal en JavaScript: soporte nativo para **clic y tap** en dispositivos táctiles/móviles con alternancia de `data-state="open"` y `aria-expanded="true"/"false"`, cierre accesible al pulsar `Escape`, cierre al hacer clic fuera (*click-outside*), cierre al hacer scroll y reposicionamiento determinista en `mouseenter`/`focusin`.
    - Contención horizontal suave mediante `style.marginLeft` (en lugar de sobrescribir `style.transform`) para preservar el centrado exacto `-translate-x-1/2` y la interpolación de animación sin saltos ni desalineaciones.
    - Saneamiento de tokens cromáticos: sustituido `text-brand-pistachio` por el token canónico universal `text-pistachio` y fijado el fondo opaco `#141414` para erradicar cualquier transparencia indeseada.
  - **Ampliación de Exportaciones Astro a 11 Componentes:**
    - Creado `Preloader.astro` en `gsap-preloader/astro/` adoptando la implementación probada y optimizada de la landing con metamorfosis MorphSVG, persistencia en sessionStorage y notificación síncrona `synthex:page-ready`.
    - Creado `FooterBounceCurve.astro` en `gsap-footer-bounce/astro/` con cinemática sticky rubber-band, snap-bounce amortiguado `elastic.out` y filtro de grano analógico 35mm integrado en SVG único.
    - Actualizado `WavyUnderlineHeading.astro` para admitir la propiedad polimórfica `as?: 'h1' | 'h2' | 'h3' | 'span'` y `headingClass?: string`, permitiendo su reutilización directa como titular monumental H1 o H2 en cualquier página.
- **2026-10-20 (Publicación Canónica a NPM Exclusivamente mediante Git Tag):**
  - **Directiva Ineludible de Publicación:** Queda prohibido el uso de `npm publish` manual desde el entorno local. Toda publicación de versión a NPM de `@synthex-engineers/refined-tech` debe originarse mediante la creación y subida de un **Git Tag** (ej. `vX.Y.Z` o `@synthex-engineers/refined-tech@X.Y.Z`), delegando en los runners de CI/CD la compilación limpia, validación de tests y subida automatizada al registro de NPM.




