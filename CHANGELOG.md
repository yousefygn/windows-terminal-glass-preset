# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed

- `install.ps1` now detects the legacy array-style `profiles` format and stops with a clear message instead of writing a no-op per-profile `defaults` key.

### Changed

- `README.md`: documented install steps without Git (ZIP download), disk footprint (~300 KB, nothing downloaded during setup), no-admin/no-reboot behavior, hardware/OS compatibility, High contrast/Battery Saver blur caveats, the uninstall-restores-backup caveat and the legacy `profiles` array limitation.

## [1.0.0] - 2026-12-21

### Added

- `install.ps1` — merges the glass preset (`opacity`, `useAcrylic`, `useAcrylicInTabRow`, `padding`, optional font) into `profiles.defaults` of the existing Windows Terminal `settings.json`.
- Timestamped backup (`settings.json.glass-backup-YYYYMMDD-HHMMSS.bak`) before any write.
- Parse validation before and after writing; the script changes nothing if the existing file cannot be parsed.
- Auto-detection of Store, Preview and unpackaged Windows Terminal settings locations.
- Options: `-WithFont`, `-Launch`, `-NoBackup`, `-SettingsPath`.
- `uninstall.ps1` — restores the newest backup, or removes the preset keys if no backup exists.
- Bilingual (English / فارسی) landing page in `index.html` for optional local preview.
- Project community files: `README.md`, `LICENSE` (MIT), `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, issue templates and pull request template.
