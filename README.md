# Windows Terminal Glass Preset

[![License: MIT](https://img.shields.io/badge/License-MIT-6fe7ff.svg)](LICENSE)
[![PowerShell 5.1+](https://img.shields.io/badge/PowerShell-5.1%2B-8f7bff.svg)](#requirements)

**Repository:** https://github.com/yousefygn/windows-terminal-glass-preset

Give Windows Terminal a clean frosted-glass (acrylic) look with one small PowerShell script.

The installer merges a handful of appearance settings into your **existing**
Windows Terminal `settings.json` — it does not replace the file and does not
touch any other setting, profile, color scheme, or keybinding.

## What it changes

Only these keys inside `profiles.defaults`:

| Key | Value | Notes |
| --- | --- | --- |
| `opacity` | `50` | Terminal background opacity (0–100) |
| `useAcrylic` | `true` | Enables the acrylic blur behind the terminal |
| `useAcrylicInTabRow` | `true` | Makes the tab row acrylic too |
| `padding` | `12, 10, 12, 10` | Slightly roomier padding |
| `font.face` | `Cascadia Mono` | Only with `-WithFont` |
| `font.size` | `11` | Only with `-WithFont` |

## Requirements

- Windows 10 (1903+) or Windows 11
- Windows Terminal (Store, Preview, or unpackaged build)
- Windows PowerShell 5.1 or PowerShell 7+
- **Transparency effects turned on** in Windows:
  Settings → Personalization → Colors → Transparency effects

## Install

```powershell
git clone https://github.com/yousefygn/windows-terminal-glass-preset.git
cd windows-terminal-glass-preset
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

Open a new Windows Terminal window (or restart Terminal) to see the result.

### Options

| Option | Effect |
| --- | --- |
| `-WithFont` | Also set the font to Cascadia Mono 11 |
| `-Launch` | Start Windows Terminal after applying |
| `-NoBackup` | Skip the timestamped backup file |
| `-SettingsPath <path>` | Edit a specific `settings.json` (Store, Preview and unpackaged locations are auto-detected) |

Example:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -WithFont -Launch
```

## Uninstall

```powershell
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
```

It restores the newest `settings.json.glass-backup-*.bak` file created by the
installer. If no backup exists, it removes the keys that the preset added.

## Safety

- Before writing anything, the current `settings.json` is backed up next to it
  with a timestamp: `settings.json.glass-backup-YYYYMMDD-HHMMSS.bak`.
- If `settings.json` cannot be read or parsed as JSON, the script stops and
  changes nothing.
- The script only edits `settings.json`. It does not touch the registry,
  system files, Explorer, or the taskbar, and it downloads nothing.
- Everything else in your settings (profiles, schemes, actions, keybindings) is
  preserved.

## Troubleshooting

**No blur / solid background**

- Turn on **Transparency effects** in Windows settings.
- Turn off **Battery Saver / Energy Saver** — Windows disables acrylic while it
  is active. Also note that some laptops disable it at low battery levels.
- Acrylic is disabled in Remote Desktop sessions.
- Make sure `"opacity"` is below `100` and `"useAcrylic"` is `true` in
  `profiles.defaults`.
- Fully close all Windows Terminal windows and reopen it.

**"settings.json was not found"**

Start Windows Terminal once so it creates its settings file, close it, then run
the script again.

**"Could not parse ... as JSON"**

Your `settings.json` has a syntax error (or comments/trailing commas from manual
editing). Fix it or reset it from Windows Terminal's settings UI, then re-run.

## Notes

This is a **settings preset**, not a patcher. The glass effect itself is a
built-in Windows Terminal feature (`useAcrylic`); the preset only configures it
with sensible values. Because acrylic appearance depends on your Windows
version, GPU driver and power state, results can vary slightly between machines.

## Landing page (optional, local)

`index.html` is a self-contained, bilingual (English / فارسی) landing page with
no external dependencies. It is **not** deployed automatically — open
`index.html` locally in a browser to preview it, or enable GitHub Pages
yourself if you ever want to host it.

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) and the
[Code of Conduct](CODE_OF_CONDUCT.md). Please report security issues privately
as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)

---

## فارسی

این مخزن یک «پریست» کوچک برای شیشه‌ای (Acrylic) کردن پنجره‌ی Windows Terminal است.

- `install.ps1` فقط چند کلید ظاهری را داخل بخش `profiles.defaults` فایل `settings.json` فعلی شما merge می‌کند؛ بقیه‌ی تنظیمات، پروفایل‌ها، رنگ‌ها و میان‌برها دست‌نخورده می‌مانند.
- قبل از هر تغییری یک بکاپ زمان‌دار کنار فایل ساخته می‌شود: `settings.json.glass-backup-YYYYMMDD-HHMMSS.bak`.
- `uninstall.ps1` آخرین بکاپ را برمی‌گرداند.
- هیچ چیزی دانلود نمی‌شود و به رجیستری، فایل‌های سیستمی، Explorer یا تسک‌بار دست زده نمی‌شود.
- برای دیده‌شدن بلور، باید **Transparency effects** ویندوز روشن باشد و **Battery Saver / Energy Saver** خاموش باشد.
- با سوییچ `-WithFont` فونت هم روی `Cascadia Mono 11` تنظیم می‌شود.
