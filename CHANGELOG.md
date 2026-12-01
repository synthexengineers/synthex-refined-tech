# Changelog

All notable changes to **Synthex Refined Tech** (`synthexengineers/synthex-refined-tech`) will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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

[Unreleased]: https://github.com/synthexengineers/synthex-refined-tech/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/synthexengineers/synthex-refined-tech/releases/tag/v1.2.0
[1.1.1]: https://github.com/synthexengineers/synthex-refined-tech/releases/tag/v1.1.1
