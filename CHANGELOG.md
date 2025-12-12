# Changelog

All notable changes to this project will be documented in this file.

## [1.0.2] - 2025-12-11

### Fixed
- MutationObserver now watches for any element containing `data-obsidian` links
- Catches links added asynchronously after container elements render

## [1.0.1] - 2025-12-11

### Fixed
- Fixed hook handlers not attaching in Foundry v13 due to timing issues
- Added `renderJournalTextPageSheet` hook for text page content
- Added MutationObserver fallback for dynamically loaded journal content

## [1.0.0] - 2025-12-11

### Added
- Initial release
- Support for `data-obsidian` attribute on links in journal entries
- Support for custom vault via `data-vault` attribute
- Default vault set to "DND"
- Foundry VTT v13 compatibility using vanilla JavaScript
- Hooks for `renderJournalPageSheet`, `renderJournalSheet`, `renderJournalPageSheetHTML`, `renderJournalSheetHTML`
