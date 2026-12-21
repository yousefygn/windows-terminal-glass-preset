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
- Any hardware that can run Windows Terminal (Intel, AMD or ARM; integrated or
  discrete graphics). No specific GPU or driver is required.
- Windows 7 / 8 / 8.1 are not supported (Windows Terminal does not run there).
- Very old Windows Terminal builds that store `profiles` as an array are not
  supported. Open/update Windows Terminal once so it converts the file to the
  current format, then run the installer again — it refuses to edit that
  legacy format and changes nothing.

## Install

No installer (.exe) is bundled and **nothing is downloaded during setup**.
The whole repository is about **300 KB**; the two scripts are ~7.5 KB in total.

1. Get the files: either clone the repository, or on GitHub click
   **Code → Download ZIP** and extract it (no Git required).
2. Open Windows Terminal once so it creates `settings.json`, then close all
   Terminal windows.
3. In the project folder run:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

If you used `git clone`, the full sequence is:

```powershell
git clone https://github.com/yousefygn/windows-terminal-glass-preset.git
cd windows-terminal-glass-preset
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

4. Open a new Windows Terminal window (or pass `-Launch`) to see the result.

No administrator rights, reboot or system restart are required. The installer
adds no services, scheduled tasks or background processes, and does not copy
anything into `Program Files` or `Windows` — only the project folder (~300 KB)
and one backup copy of `settings.json` (a few KB) remain on disk.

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

Because the backup is the whole file from before installation, settings you
changed in Windows Terminal **after** installing are reverted as well. If you
only want to drop the glass look while keeping later changes, set `opacity` to
`100` or remove the keys listed above from `profiles.defaults` by hand.

## Safety

- Before writing anything, the current `settings.json` is backed up next to it
  with a timestamp: `settings.json.glass-backup-YYYYMMDD-HHMMSS.bak`.
- If `settings.json` cannot be read or parsed as JSON, the script stops and
  changes nothing.
- The script only edits `settings.json`. It does not touch the registry,
  system files, Explorer, or the taskbar, and it downloads nothing.
- Everything else in your settings (profiles, schemes, actions, keybindings) is
  preserved. PowerShell rewrites `settings.json`, so formatting and key order
  may change, but the values themselves are kept.
- No administrator rights, reboot, service, scheduled task or background
  process are involved. Nothing is installed into `Program Files` or `Windows`.
- Footprint on disk: the project folder (~300 KB) plus one timestamped backup
  of `settings.json` (a few KB) next to the original file.

## Troubleshooting

**No blur / solid background**

- Turn on **Transparency effects** in Windows settings.
- Turn off **Battery Saver / Energy Saver** — Windows disables acrylic while it
  is active. Also note that some laptops disable it at low battery levels.
- Acrylic is disabled in Remote Desktop sessions.
- Turn off **High contrast / contrast themes** and avoid **Adjust for best
  performance** in Performance Options — both turn transparency off.
- On very weak hardware the blur itself can use noticeable GPU time and
  battery; whenever Windows enables Battery Saver, the blur is dropped
  automatically.
- Make sure `"opacity"` is below `100` and `"useAcrylic"` is `true` in
  `profiles.defaults`.
- Fully close all Windows Terminal windows and reopen it.

**"settings.json was not found"**

Start Windows Terminal once so it creates its settings file, close it, then run
the script again.

**"Could not parse ... as JSON"**

Your `settings.json` has a syntax error (or comments/trailing commas from manual
editing). The script stops before writing anything, so nothing is changed. Fix
the file or reset it from Windows Terminal's settings UI, then re-run.

## Notes

This is a **settings preset**, not a patcher. The glass effect itself is a
built-in Windows Terminal feature (`useAcrylic`); the preset only configures it
with sensible values. Because acrylic appearance depends on your Windows
version, GPU driver and power state, results can vary slightly between machines.

**Hardware and OS:** any PC that can run Windows Terminal can run this preset —
there is no GPU brand or model requirement, and no driver is installed. The
blur is drawn by Windows (DWM), so what you actually see depends on Windows
transparency settings, power state and Remote Desktop, not on the graphics
card. Windows 7 / 8 / 8.1 do not have Windows Terminal and are not supported.
Some Windows Server or LTSC images ship without Windows Terminal or Microsoft
Store; the preset only works where Windows Terminal is already installed.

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

- **حجم:** کل پروژه حدود ۳۰۰ کیلوبایت است (دو اسکریپت روی‌هم حدود ۷.۵ کیلوبایت). هنگام نصب هیچ چیزی از اینترنت دانلود نمی‌شود؛ فقط پوشه‌ی پروژه و یک بکاپ چند کیلوبایتی از `settings.json` به سیستم اضافه می‌شود. فایل exe یا نصاب جداگانه‌ای وجود ندارد.
- **مراحل نصب:** فایل‌ها را بگیرید (کلون یا دکمه‌ی **Code → Download ZIP**)، یک بار Terminal را باز کنید تا `settings.json` ساخته شود و همه‌ی پنجره‌ها را ببندید، بعد در پوشه‌ی پروژه اجرا کنید:
  `powershell -ExecutionPolicy Bypass -File .\install.ps1`
  سپس یک پنجره‌ی جدید Terminal باز کنید (یا از `-Launch` استفاده کنید).
- **بدون ادمین:** نه دسترسی Administrator لازم است، نه ری‌استارت، نه نصب در `Program Files` یا `Windows`، نه سرویس/تسک زمان‌بندی‌شده و نه پروسه‌ی پس‌زمینه.
- **چه تغییر می‌کند:** فقط چند کلید ظاهری داخل `profiles.defaults` در `settings.json` فعلی merge می‌شود (`opacity: 50`، `useAcrylic: true`، `useAcrylicInTabRow: true`، `padding`). بقیه‌ی تنظیمات، پروفایل‌ها، رنگ‌ها و میان‌برها دست‌نخورده می‌مانند؛ فقط قالب‌بندی و ترتیب کلیدها ممکن است هنگام بازنویسی عوض شود.
- **بکاپ و برگشت:** قبل از هر تغییری یک بکاپ زمان‌دار کنار فایل ساخته می‌شود: `settings.json.glass-backup-YYYYMMDD-HHMMSS.bak`. اسکریپت `uninstall.ps1` همان بکاپ را برمی‌گرداند؛ پس تغییراتی هم که بعد از نصب در خود Terminal داده‌اید به حالت قبل برمی‌گردد. اگر می‌خواهید فقط ظاهر شیشه‌ای برود، `opacity` را دستی `100` کنید.
- **ایمنی و باگ:** اگر `settings.json` پیدا نشود، خالی باشد، یا JSON معتبر نباشد (مثلاً کامنت یا ویرگول اضافه داشته باشد)، اسکریپت با خطا متوقف می‌شود و هیچ تغییری نمی‌دهد. به رجیستری، فایل‌های سیستمی، Explorer یا تسک‌بار دست نمی‌زند. احتمال خرابی روی تنظیمات معمول امروزی خیلی کم است.
- **سازگاری:** روی هر سیستم و سخت‌افزاری که Windows Terminal اجرا شود کار می‌کند (Intel، AMD یا ARM؛ گرافیک مجتمع یا مجزا) و به کارت گرافیک خاصی وابسته نیست. ویندوز ۱۰ نسخه ۱۹۰۳ به بعد یا ویندوز ۱۱ لازم است؛ ویندوز ۷/۸/۸.۱ پشتیبانی نمی‌شود. تنظیمات خیلی قدیمی که `profiles` را به شکل آرایه نگه می‌دارند پشتیبانی نمی‌شوند؛ اول Terminal را یک بار باز/به‌روز کنید تا فایل به قالب جدید مهاجرت کند، بعد اسکریپت را اجرا کنید (روی قالب قدیمی اسکریپت بدون تغییر فایل متوقف می‌شود).
- **برای دیده‌شدن بلور:** **Transparency effects** ویندوز روشن باشد، **Battery Saver / Energy Saver** خاموش باشد، در Remote Desktop نباشید، تم High Contrast فعال نباشد و در Performance Options گزینه‌ی «Adjust for best performance» فعال نباشد. روی سخت‌افزار خیلی ضعیف بلور کمی از GPU و باتری مصرف می‌کند.
- با سوییچ `-WithFont` فونت هم روی `Cascadia Mono 11` تنظیم می‌شود.
