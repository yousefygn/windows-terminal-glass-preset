# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/).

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
