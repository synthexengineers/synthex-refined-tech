# Changelog

All notable changes to **Synthex Refined Tech** (`synthexengineers/synthex-refined-tech`) will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.1.0] - 2026-12-02

### Added

- Promoted new multi-framework **`PricingCard`** (`SRT-CRD-08`) across Angular, React, Astro, and HTML with Dual Editorial styling (`theme?: 'dark' | 'light'`), featured top pill, monospace pricing block, and bottom-aligned CTA.
- Added `theme?: 'dark' | 'light'` prop across Astro, React, and Angular for `SolutionBentoCard` (`SRT-CRD-07`), `ProcessStepCard` (`SRT-CRD-06`), `HelpTooltip` (`SRT-TLP-01`), and `WavyUnderlineHeading` (`SRT-GSAP-UND01`).
- Added `variant?: 'pistachio' | 'dark'` and optional `fillColor` props to `FooterBounceCurve.astro` (`SRT-GSAP-FBT01`) to support `#111111` Charcoal footer transitions.

### Changed

- Updated `FooterBounceCurve.astro` to render a flat top edge (`M 0,0 Q 720,0 1440,0 L 1440,1000 L 0,1000 Z`) on iOS / touch / mobile devices while preserving the full GSAP elastic curve on desktop.
- Refined light-mode styles in `SlidingPillTabs` (`SRT-TAB-01`) and `SmoothAccordion` (`SRT-ACC-01`) to use high-contrast Light Editorial tokens (`#111111` charcoal, `#E0F9B5` pistachio, `#F0F2EC` muted surface) without dark olive ink.

## [2.0.0] - 2026-12-02

### Breaking Changes

- Removed `#CCF586`, `electric`, `pistachioHover` (`#CCF586` -> `#D2F29D`), and `glowElectric` across `tokens/index.ts`, `tokens/refined-tech.css`, `tokens/tailwind-preset.js`, and all UI primitives in favor of soft pistachio and Dual Editorial tokens.
- Removed `dropdown-select` (`st-dropdown-select` / `DropdownSelect`), unified cleanly into `animated-dropdown` (`st-animated-dropdown` / `AnimatedDropdown`).

### Added

- Unified Dual Editorial foundations (`Dark Editorial` + `Light Editorial`: `canvasLight`, `surfaceLight`, `surfaceLightMuted`, `borderLight`, `borderLightStrong`, `inkLight`, `mutedLight`, `pistachioTint`, `pistachioInk`), typography scale (`fontSizes`, `fontWeights`, `lineHeights`, `letterSpacing`), semantic status colors for dark and light modes, `motion` timings/easings, and responsive `breakpoints`.
- `[data-theme="light"]` semantic CSS custom properties in `tokens/refined-tech.css` and complete Tailwind preset utilities.
- Redesigned interactive Living Portal (`synthex-refined-tech.netlify.app`) with a dedicated **Fundamentos** view (`FoundationsSection.astro`) and a global **Vista Oscuro / Claro** preview switcher.
- Added optional `theme?: 'dark' | 'light'` dual-mode support to the 14 core transversal primitives (`button-primary`, `button-secondary`, `button-outline`, `input-text`, `toggle-switch`, `animated-dropdown`, `badge-status`, `alert-banner`, `modal-dialog`, `command-palette-modal`, `bento-grid-card`, `metric-card`, `sliding-pill-tabs`, `smooth-accordion`) across Angular, React, and Astro.

### Changed

- Updated `scripts/sync-components.js` to read the package version dynamically from `package.json`.
- Calibrated heights and typography across buttons, inputs, dropdowns, badges, alerts, and cards without arbitrary Tailwind classes.

## [1.2.0] - 2026-11-30

### Added

- Promoted `command-palette-modal` (`SRT-CMD-02`), `smooth-accordion` (`SRT-ACC-01`), and `sliding-pill-tabs` (`SRT-TAB-01`) across Angular, React, Astro, and HTML.
- Added Astro implementations and exports for `ManifestoIconBox` (`SRT-ICN-01`) and `CommandKTrigger` (`SRT-CMD-01`).
- Added adaptive iOS/touch 60fps execution modes in `Preloader.astro` and `FooterBounceCurve.astro`, skipping heavy MorphSVG/ScrollTrigger paths on touch devices while revealing `#footer-contact-card` via `IntersectionObserver`.
- Added Astro technology filter pill, `forms` and `overlays` category pills, and bilingual OSS documentation (`README.md`, `README.es.md`, MIT `LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, GitHub templates, and CI workflow).

### Changed

- Synced `client-trust-card` (`SRT-CRD-05`) to the editorial 12-column case-study layout with configurable generic OSS defaults.
- Hardened `wavy-underline-heading` (`SRT-GSAP-UND01`) with `try/catch` `getTotalLength()` fallback (`320`) and `autoRound: false` for Safari.
- Fixed `language-selector-pill` (`SRT-NAV-02`) token usage (`pistachio`) and WCAG AA contrast (`text-slate-300`, `text-slate-400`).
- Replaced `transition-all duration-300` with `transition-colors transition-shadow duration-300` in `solution-bento-card` and `process-step-card` so CSS never conflicts with GSAP transforms.
- Updated `scripts/build-package.js` to dynamically discover and package all Astro components.

### Fixed

- Fixed Living Preview (`src/pages/index.astro`, `Header.astro`, `FilterNavbar.astro`) header/navbar sticky overlap, `gsap-footer-bounce` contrast, `group/copy` hover selector, dynamic SSR component count, `magic-link-card` grid col-span balance, `workspace-switcher` z-index cleanup, delegated document click/Escape handlers without memory leaks, touch/reduced-motion gating for magnetic/bounce animations, and accessibility attributes (`type="button"`, `aria-expanded`, `role="status"`).

## [1.1.1] - 2026-10-15

### Added

- Initial public NPM package build (`@synthex-engineers/refined-tech`) with Angular Ivy partial compilation, React ESM/CJS, Astro components, Tailwind preset, and CSS tokens.

[Unreleased]: https://github.com/synthexengineers/synthex-refined-tech/compare/v2.1.0...HEAD
[2.1.0]: https://github.com/synthexengineers/synthex-refined-tech/releases/tag/v2.1.0
[2.0.0]: https://github.com/synthexengineers/synthex-refined-tech/releases/tag/v2.0.0
[1.2.0]: https://github.com/synthexengineers/synthex-refined-tech/releases/tag/v1.2.0
[1.1.1]: https://github.com/synthexengineers/synthex-refined-tech/releases/tag/v1.1.1
