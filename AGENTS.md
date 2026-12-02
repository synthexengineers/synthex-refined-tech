# Memoria Técnica y Gobernanza: Synthex Refined Tech (`brand/synthex-refined-tech/`)

## 1. Ámbito, Jerarquía y Misión
- **Ámbito Exclusivo:** Este archivo regula **EXCLUSIVAMENTE el directorio `brand/synthex-refined-tech/` y sus subcarpetas**.
- **Jerarquía Piramidal:** Subordinado directamente a `brand/AGENTS.md` y a la memoria raíz `AGENTS.md`.
- **Misión:** Almacén canónico de tokens de diseño, componentes de interfaz modulares multi-framework (Angular 19+, React 19+, Astro y HTML/Tailwind) y animaciones cinemáticas GSAP bajo arquitectura "1 componente, 1 carpeta por tecnología", exportable como paquete canónico `@synthex-engineers/refined-tech` con catálogo interactivo en **Astro** y motor de sincronización automática.
- **Skill Especializada:** Gobernado mediante `.agents/skills/synthex-refined-tech-manager/SKILL.md`.
- **Fuente de Verdad:**
  - Guía de Estilo: `vault/Arquitecturas/Synthex - Sistema de Diseño y Guía de Estilo Visual.md`
  - Arquitectura Técnica: `vault/Arquitecturas/Synthex Refined Tech - Arquitectura de Librería y Catálogo de Componentes.md`
  - Proyecto Vault: `vault/Proyectos/Synthex Refined Tech.md`
  - Plan de Implementación: `vault/Planes/Synthex Refined Tech - Plan de Implementación y Catálogo.md`
  - Tokens Maestros: `brand/02-guidelines/tokens.json`

---

## 2. Estructura Interna del Repositorio

```text
brand/synthex-refined-tech/
├── AGENTS.md                  # Esta memoria viva de gobernanza técnica
├── README.md                  # Documentación oficial en inglés
├── README.es.md               # Documentación oficial en español
├── package.json               # Configuración del paquete exportable @synthex-engineers/refined-tech
├── astro.config.mjs           # Integraciones oficiales Astro
├── tsconfig.json              # Configuración TypeScript estricta
├── registry/                  # Catálogo canónico de componentes
│   └── components.json        # Registro JSON con identificadores cruzados y disponibilidad
├── tokens/                    # Tokens de diseño en código
│   ├── index.ts               # Constantes tipadas en TypeScript
│   ├── refined-tech.css       # Variables CSS personalizadas (:root)
│   ├── tailwind-preset.js     # Configuración compartida de Tailwind
│   └── tailwind-preset.d.ts   # Tipado estricto del preset de Tailwind
├── scripts/                   # Automatización, sincronización y empaquetado
│   ├── sync-components.js     # Motor de auto-detección y regeneración de barriles
│   ├── build-package.js       # Empaquetador oficial ESM/CJS/Ivy/Astro
│   └── dev.js                 # Arranque unificado de desarrollo con sincronización continua
└── src/                       # Aplicación de Catálogo y Librería Modular
    ├── index.ts               # Punto de entrada raíz de @synthex-engineers/refined-tech
    ├── layouts/               # Plantillas base (CatalogLayout.astro)
    ├── components/
    │   ├── core/              # Componentes del visor (Header, FilterNavbar, FoundationsSection)
    │   └── library/           # Componentes modulares (1 ID, 1 carpeta por tecnología)
    │       ├── angular/       # Barril auto-generado de componentes Angular 19+
    │       ├── react/         # Barril auto-generado de componentes React 19+
    │       ├── astro/         # Barril auto-generado de componentes Astro
    │       └── <slug>/
    │           ├── meta.json  # Metadatos del componente
    │           ├── html/      # Fragmento HTML + Tailwind
    │           ├── angular/   # Componente independiente Angular 19+
    │           ├── react/     # Componente React TSX
    │           └── astro/     # Componente nativo Astro (cuando aplica)
    └── pages/
        └── index.astro        # Catálogo interactivo con selector de tecnología y filtros
```

---

## 3. Reglas de Oro de los Componentes y Registro

1. **Arquitectura "1 Componente = 1 ID Canónico + 1 Carpeta por Tecnología":**
   - Cada componente tiene exactamente un identificador formal (por ejemplo, `SRT-BTN-01`, `SRT-TMR-01`, `SRT-GSAP-PRE01`).
   - El código se estructura por subcarpetas de tecnología (`angular/`, `react/`, `astro/`, `html/`) dentro de `src/components/library/<slug>/`.
   - Cobertura completa: Todos los componentes del registro cuentan con implementaciones nativas en Angular 19+, React 19+ y fragmentos HTML con clases Tailwind, además de componentes Astro en las primitivas promocionadas desde producción.
2. **Doble Selector Desacoplado en Barra de Filtros:**
   - **Nivel 1:** Buscador reactivo + Selector de Tecnología (`Todas` activa por defecto, `Angular`, `React`, `Astro`, `HTML`).
   - **Nivel 2:** Filtro por Categorías con desplazamiento horizontal fluido (`Todas`, `Acciones`, `Entradas`, `Formularios`, `Datos`, `Navegación`, `Feedback`, `Tarjetas & Bento`, `Overlays`, `Animaciones GSAP`).
3. **Disposición Bento y Pie Anclado al Fondo:**
   - La cuadrícula de previsualización opera en formato Bento modular, donde componentes anchos (`table-ledger-row`, `gsap-footer-bounce`, `gsap-preloader`) ocupan 2 columnas (`col-span-1 md:col-span-2`).
   - El lienzo de previsualización utiliza `flex-1` y el pie con botones de copia utiliza `mt-auto` para alinearse siempre al borde inferior.
4. **Directiva de Tipografía Generosa y Legibilidad:**
   - Prohibido el uso de tamaños de fuente inferiores a `text-xs` (12px). Títulos de componentes en `text-sm`/`text-base`, etiquetas en `text-xs font-mono`, cuerpos en `text-sm` y botones de copia en `text-xs font-mono px-2.5 py-1.5`.
5. **Animaciones Cinemáticas con Recarga Explícita y Adaptación Móvil 60fps:**
   - Toda animación dispone de un botón visible de recarga (`Recargar animación`).
   - El preloader cinemático (`SRT-GSAP-PRE01`) y la curva elástica del pie (`SRT-GSAP-FBT01`) integran degradación adaptativa en dispositivos táctiles, iOS Safari y `prefers-reduced-motion` para garantizar 60fps estables sin bloqueos del hilo principal.
6. **Erradicación Total de Clichés de IA y Logotipo Oficial Canónico:**
   - Prohibido el uso de puntos parpadeantes (`animate-ping`), halos desmedidos o pseudo-telemetría decorativa vacía.
   - Prohibido simular el isotipo con texto; usar siempre los trazados vectoriales canónicos de `brand/01-identity/vectors/`.
7. **Prohibición Absoluta de Mostrar IDs en la Interfaz del Catálogo:**
   - En las tarjetas visuales del catálogo queda terminantemente prohibido mostrar identificadores como `SRT-SWT-01` o `SRT-BTN-01`. Los IDs residen exclusivamente en los metadatos (`meta.json`, `components.json`).
8. **Interactividad Real Obligatoria en Previsualizaciones:**
   - Todo componente del catálogo debe ser funcional e interactivo en su tarjeta de previsualización.
9. **Desarrollo Guiado por Pruebas:**
   - Toda interacción, cambio de estado, exportación o corrección se rige bajo el ciclo Red -> Green -> Refactor con pruebas automatizadas en `tests/` ejecutadas mediante Vitest (`npm test`).
10. **Exportación Modular Oficial del Paquete `@synthex-engineers/refined-tech`:**
    - `@synthex-engineers/refined-tech`: Punto de entrada raíz (`tokens`, `colors`, `registry`).
    - `@synthex-engineers/refined-tech/angular`: Componentes independientes Angular 19+ compilados con tipos `.d.ts`.
    - `@synthex-engineers/refined-tech/react`: Componentes tipados React 19+ compilados con tipos `.d.ts`.
    - `@synthex-engineers/refined-tech/astro`: Componentes nativos Astro empaquetados en `dist/astro/` con tipados.
    - `@synthex-engineers/refined-tech/tokens`: Constantes TypeScript (`colors`, `fonts`, `fontSizes`, `fontWeights`, `lineHeights`, `letterSpacing`, `radii`, `spacing`, `heights`, `shadows`, `borders`, `motion`, `breakpoints`).
    - `@synthex-engineers/refined-tech/css`: Variables de diseño CSS (`:root` oscuro y `[data-theme="light"]` claro).
    - `@synthex-engineers/refined-tech/tailwind-preset`: Configuración compartida de Tailwind CSS.
    - `@synthex-engineers/refined-tech/registry`: Metadatos del registro JSON.
11. **Pipeline de Empaquetado (`dist/`) y Publicación Automatizada vía Etiqueta Git:**
    - `npm run build:lib` compila mediante `tsup`, `ngc` y `scripts/build-package.js` generando los artefactos de distribución en `dist/`.
    - Queda terminantemente prohibido ejecutar `npm publish` manualmente en local; la publicación se dispara exclusivamente mediante etiqueta Git en CI/CD.
    - El catálogo web se compila en `dist-catalog/` (`outDir: './dist-catalog'` en `astro.config.mjs`) y se despliega en `synthex-refined-tech.netlify.app`.
12. **Alineación Obligatoria con Estándares de UI Dual Editorial y Cero Clases Arbitrarias (v2.0.0):**
    - Todo componente, plantilla, fragmento y tarjeta del catálogo debe utilizar exclusivamente tokens oficiales oscuros (`bg-charcoal`, `bg-charcoal-card`, `bg-charcoal-surface`, `bg-slateSurface`, `border-slateBorder`, `bg-pistachio`, `bg-pistachio-hover`, `text-muted`, `text-snow`, `text-gold`) o claros editoriales (`bg-canvasLight`, `bg-surfaceLight`, `bg-surfaceLightMuted`, `border-borderLight`, `border-borderLightStrong`, `text-inkLight`, `text-mutedLight`, `bg-pistachio-tint`, `text-pistachio-ink`).
    - Queda prohibido utilizar `#CCF586`, `electric`, clases arbitrarias con corchetes o tokens internos prefijados con `brand-` dentro de la librería pública.
13. **SRT como Fuente Única de Primitivas UI y Cero Duplicación por Texto:**
    - `animated-dropdown` es la base única y universal para todos los desplegables del ecosistema (en v2.0.0 se eliminó el antiguo `dropdown-select`).
14. **Separación de Lógica de Negocio:**
    - Los componentes específicos de dominio de una aplicación residen en su aplicación respectiva consumiendo las primitivas y tokens de SRT.
15. **Consumo Mandatorio de Botones Oficiales de SRT:**
    - Toda acción o botón interactivo en las aplicaciones consumidoras debe emplear `button-primary`, `button-secondary` o `button-outline`.
16. **Sincronización de `package-lock.json` en Repositorio Independiente, `esbuild` y `@types/node` Explícitos:**
    - `esbuild` (`^0.28.2`) y `@types/node` deben declararse explícitamente en `devDependencies` junto con `allowScripts: { esbuild: true, sharp: true }`.
    - Dado que este paquete opera como repositorio independiente en GitHub Actions y Netlify (sin acceso al `node_modules` de la raíz del monorepo), `tsconfig.json` debe fijar `"typeRoots": ["./node_modules/@types"]` para evitar que `astro check` o `tsc` hereden silenciosamente definiciones globales desde `../../node_modules/@types`.
    - Siempre que cambie la versión del paquete o sus dependencias, debe regenerarse `package-lock.json` con `npm --prefix brand/synthex-refined-tech install --package-lock-only --workspaces=false --legacy-peer-deps` y mantener `npm ci --legacy-peer-deps` en los flujos de GitHub Actions.
17. **Ejecución Segura de CLIs en Windows / Node.js >= 20.12.2 / 24 (Prevención de `spawn EINVAL`):**
    - Bajo el endurecimiento de Node.js en Windows (CVE-2024-27980), invocar `child_process.spawn('npx.cmd', ...)` o cualquier fichero `.cmd`/`.bat` sin `shell: true` lanza `Error: spawn EINVAL` (`errno: -4071`).
    - Los scripts Node del repositorio (`scripts/dev.js`, etc.) DEBEN resolver el entrypoint JavaScript real del paquete mediante `createRequire(import.meta.url).resolve('astro/package.json', { paths: [rootDir] })` (leyendo `bin.astro`) y lanzarlo directamente con `process.execPath`, evitando tanto `.cmd` como `shell: true`.
    - Asimismo, `scripts/sync-components.js` protege su ejecución automática mediante detección `isDirectRun` para no duplicar sincronizaciones al ser importado por `dev.js` o `build-package.js`.
