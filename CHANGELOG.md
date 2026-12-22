# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).



## [0.1.0] - 2026-12-22

### Added

- **Placeholders inside attributes**: Placeholders are now highlighted inside HTML tags too, e.g. `<a href="{{url}}" class="btn {{::cls}}">`, including unquoted values, `style`/`onclick` attributes and placeholders used in place of an attribute (`<div {{attrs}}>`). Comments, `<script>` and `<style>` sections are not affected.

### Fixed

- **Placeholder highlighting**: The placeholder rule used patterns that could match an empty string, so VS Code's tokenizer gave up right after `{{` — the rest of the placeholder *and everything after it on the same line* (closing tags, other HTML) lost its highlighting. Placeholders are now matched as one positional `{{data:action:name}}` rule. Theme scopes (`variable.other.{data,action,name}.morph`, `punctuation.separator.placeholder.morph`) are unchanged; `punctuation.definition.placeholder.{begin,end}.morph` were added for the braces.
- **Grammar tests**: The `test-fixtures/grammar/*.morph` files had an invalid header and no assertions, so they never tested anything. They are replaced by scope assertions in `test-fixtures/grammar-specs/*.js`, checked by `scripts/test-grammar.js` (`npm run test:grammar`, also part of `npm test`) using VS Code's own tokenizer (`vscode-textmate` + `vscode-oniguruma`) and vendored copies of VS Code's HTML/JS/CSS/JSON grammars.
- **Dependencies**: Upgraded the dev toolchain (mocha 12, `@vscode/test-electron` 4, `@vscode/vsce` 4, Biome 2.6, TypeScript 7.1) and cleared all `npm audit` findings and deprecation warnings. Removed the unmaintained `vscode-tmgrammar-test` (source of `glob@7`, `inflight` and the vulnerable `diff@4`). `overrides` now only lift `glob`/`minimatch` past vulnerable ranges still pinned by `@vscode/test-cli`, mocha and vsce; stale `allowScripts` entries were dropped. `glob` is now a declared dev dependency (the test suite imports it). `@types/vscode` is pinned to the `engines.vscode` minimum (1.134) so the typings can't offer APIs older VS Code builds lack.
- **Packaging**: `.vscodeignore` now excludes compiled tests, fixtures and scripts from the `.vsix`.
- **Repo**: Stopped tracking `out/` build output and removed a stale `.gitignore` rule that ignored `src/test/`.
- **CI**: The release workflow now uses Node 24 (required by `@vscode/test-electron` 4), runs the VS Code integration tests under `xvfb-run`, and uses current major versions of its actions.
- **CI test build**: Moved `test/` sources into `src/test/` so the existing `tsconfig.json` (`include: ["src/**/*"]`, `rootDir: "src"`) actually compiles them. Previously the test runner was a stale artifact from Nov 2025 that just happened to exist on developer machines; CI's clean clone would fail at `npm test` with `Cannot find module '.../out/test/runTest.js'`. The `Release` GitHub Actions workflow has been failing on this since 0.0.6 — masked because the Marketplace publish runs locally, not via CI.
- **Test runner import**: `src/test/suite/index.ts` was using `import * as Mocha from 'mocha'` which is no longer constructable under `@types/mocha@10.0.10`. Switched to `import Mocha = require('mocha')` (CommonJS-style import-equals-require, no `esModuleInterop` flag needed). This was the second half of why CI was red.
- **Cleanup**: Removed the stale `test/suite/*.js` and `test/suite/*.js.map` files from the repo (these were committed compiled artifacts that should never have been tracked — `out/` is already in `.gitignore`).





## [0.0.7] - 2026-08-29

### Changed

- **Dev dependencies**: Bumped `@biomejs/biome` 2.5.10 → 2.5.11, `@types/node` 26.2.0 → 26.4.0, `mocha` 11.7.5 → 11.8.0

### Fixed

- **Marketplace README**: Synced the version badge and "Current Version" text with the actually-published version. The 0.0.6 publish on 2026-08-23 went out with README still pointing at 0.0.5, so the Marketplace page was rendering a stale `Current Version: 0.0.5` until the next publish repaints the README.





## [0.0.6] - 2026-08-23

### Changed

- **Toolchain upgrade**: TypeScript 5.9 → 7.0.2, ESLint 9 → 10, Prettier 3.7 → 3.9, `@vscode/test-electron` 2 → 3, `@vscode/vsce` 3.7 → 3.9
- **Linter/Formatter**: Migrated from ESLint + Prettier to Biome 2.5 (single tool, faster runs)
- **Node imports**: Use `node:` protocol for built-in module imports
- **TypeScript config**: Explicit `types: ["node"]` (TS 7 no longer auto-injects node types)
- **Test config**: `forEach` callbacks now use block bodies where return values were being ignored

### Removed

- **TypeScript ESLint**: Dropped `@typescript-eslint/*` and `typescript-eslint` packages (incompatible with TypeScript 7)
- **ESLint config**: `eslint.config.js`, `.prettierrc.json`, `.prettierignore` removed
- **Lighthouse CI**: Dropped `@lhci/cli` and `.lighthouserc.js` (config pointed at `localhost:3000`, never matched this project)

### Security

- **Dependency overrides**: Pinned `diff ≥8.0.4` and `serialize-javascript ≥7.0.5` via npm overrides to address transitive vulnerabilities
- **Audit**: `npm audit` reports 0 vulnerabilities

### Added

- **Release workflow**: `.github/workflows/release.yml` triggered on `v*` tag push — runs lint + tests + contrast, packages `.vsix`, publishes to VS Code Marketplace (when `VSCE_PAT` secret is set), and creates a GitHub release with the `.vsix` attached





## [0.0.5] - 2025-11-18

### Added

- **Theme Variants**: Light and dark theme support
- **Automatic Theme Switching**: VS Code UI theme integration
- **Manual Theme Override**: User-selectable theme variants
- **Enhanced Accessibility**: WCAG AA compliance for both themes
- **Color Validation**: Automated contrast testing tools
- **Performance Optimization**: Fast theme switching (< 100ms)

### Changed

- **Theme Architecture**: Refactored to support multiple variants
- **Color Palette**: Optimized for both light and dark backgrounds
- **Package Configuration**: Updated theme contributions
- **Extension Description**: Updated to reflect theme variants

### Fixed

- **Contrast Issues**: Resolved low contrast in light theme
- **Color Accessibility**: Improved colorblind-friendly palette





## [0.0.4] - 2025-11-17

### Added

- Initial syntax highlighting for .morph files
- Section recognition (template, script, style, handshake)
- Placeholder highlighting with color differentiation
- Helper function visibility
- WCAG AA compliant color schemes






## [0.0.3] - 2025-11-17

### Added

- Complete TextMate grammar implementation
- Color theme with accessible contrast ratios
- Comprehensive test suite
- VS Code extension packaging

### Changed

- Updated package.json with proper language contributions
- Enhanced placeholder pattern matching






## [0.0.2] - 2025-11-17

### Added

- Basic extension structure
- Initial grammar definition
- Test framework setup






## [0.0.1] - 2025-11-17

### Added

- Project initialization
- Extension scaffolding
