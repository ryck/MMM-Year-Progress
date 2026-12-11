# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [2.4.1] - 2026-12-11

### Fixed

- The solid-colour fallback for browsers without `color-mix()` didn't apply (a declaration using `var()` can't fall back), so modern bars stayed transparent there. The `color-mix()` backgrounds are now inside an `@supports` check.
- An empty or POSIX-style `locale` (e.g. `""`, `"en_GB"`) made the month label throw; it now falls back to `language`.

## [2.4.0] - 2026-12-11

### Added

- `labels` option (default `true`): a label under each bar, right-aligned to the bar's end, showing the year, the localized month name and the ISO week number (`Week 50`). Translations: English, Spanish, German, French.

### Fixed

- Modern bars now fall back to a solid accent color in browsers without `color-mix()` support instead of disappearing.

### Changed

- Screenshots updated.

## [2.3.1] - 2026-12-11

### Changed

- Replaced the core-provided `moment` with the built-in `Date` API (same results, verified for every day from 2020 to 2030 across time zones).
- The update timer now stops while the module is hidden (`suspend`/`resume`).
- Removed the unused `debug` option.
- README: fixed the install command, added an Update section, corrected the `updateInterval` description and MagicMirror² links.
- `package.json`: corrected description and keywords, added `type`.

### Added

- ESLint setup (`node --run lint`), CHANGELOG and CODE_OF_CONDUCT.

## [2.3.0] - 2025-11-22

### Added

- `modern` option: opt-in CSS progress bars; the classic ASCII bars are the default again ([#5](https://github.com/ryck/MMM-Year-Progress/issues/5)).

## [2.2.0] - 2025-11-22

### Changed

- Responsive progress bar width.

## [2.1.0] - 2025-11-15

### Added

- `trackers` option to choose which of year, month and week to show ([#4](https://github.com/ryck/MMM-Year-Progress/issues/4)).

[2.4.1]: https://github.com/ryck/MMM-Year-Progress/compare/v2.4.0...v2.4.1
[2.4.0]: https://github.com/ryck/MMM-Year-Progress/compare/v2.3.1...v2.4.0
[2.3.1]: https://github.com/ryck/MMM-Year-Progress/compare/40549fe...v2.3.1
[2.3.0]: https://github.com/ryck/MMM-Year-Progress/commit/40549fe
[2.2.0]: https://github.com/ryck/MMM-Year-Progress/commit/e9fc7da
[2.1.0]: https://github.com/ryck/MMM-Year-Progress/commit/ce6dfa6
