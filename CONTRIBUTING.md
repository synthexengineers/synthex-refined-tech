# Contributing to Synthex Refined Tech

Thank you for your interest in contributing to **Synthex Refined Tech** (`synthexengineers/synthex-refined-tech`), maintained by [Synthex Engineers](https://github.com/synthexengineers).

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## Getting Started

1. Fork the repository on GitHub (`https://github.com/synthexengineers/synthex-refined-tech`).
2. Clone your fork locally and create a dedicated branch from `main`:
   ```bash
   git clone https://github.com/<your-username>/synthex-refined-tech.git
   cd synthex-refined-tech
   git checkout -b feat/short-descriptive-name
   ```
3. Install dependencies and run the sync script:
   ```bash
   npm ci --legacy-peer-deps
   npm run sync
   ```

## Engineering Standards

Every contribution is expected to uphold Synthex Engineers' production quality baseline:

- **One Component, One Canonical ID:** Each component in `src/components/library/<slug>/` owns one `meta.json` and technology subfolders (`angular/`, `react/`, `astro/`, `html/`).
- **Zero Arbitrary Tailwind Values:** Use canonical SRT tokens (`pistachio`, `charcoal`, `slateSurface`, `slateBorder`, `snow`, `gold`, `muted`) instead of bracketed arbitrary classes.
- **Test-Driven Development and Coverage:** New features and bug fixes must include automated Vitest tests. Minimum line coverage across modified modules must remain at or above **80%**.
- **Security and Secrets Hygiene:** Never commit API keys, tokens, credentials, `.env` files, or sensitive internal data. See [SECURITY.md](SECURITY.md) for reporting vulnerabilities.
- **Documentation Integrity:** Update `README.md`, `README.es.md`, and `CHANGELOG.md` whenever public interfaces or components change.

## Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` A new feature or component
- `fix:` A bug fix
- `docs:` Documentation-only changes
- `refactor:` Code change that neither fixes a bug nor adds a feature
- `test:` Adding or updating tests
- `chore:` Build process, CI, or tooling updates

Example:

```text
feat(components): add accessible smooth-accordion primitive across frameworks
```

## Pull Request Process

1. Run `npm test`, `npm run check`, and `npm run build` locally and verify all checks pass.
2. Keep pull requests focused on a single concern or issue.
3. Fill out the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md) completely.
4. Link any related issue using `Closes #<issue-number>`.
5. Respond constructively to code review feedback.

## Questions and Support

- Open a GitHub issue using the appropriate template in `.github/ISSUE_TEMPLATE/`.
- Reach out to Synthex Engineers at [synthexengineers@gmail.com](mailto:synthexengineers@gmail.com) or via [https://synthex-engineers.netlify.app](https://synthex-engineers.netlify.app).
