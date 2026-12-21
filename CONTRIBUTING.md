# Contributing

Thanks for wanting to improve **Windows Terminal Glass Preset**! This is a small project, so a few simple rules keep it safe and easy to review.

## Project scope

- Keep it a **settings preset**: PowerShell scripts that merge a few keys into `settings.json` and a static landing page.
- No binaries, no installers, no registry edits, no changes to Explorer or the taskbar.
- Every script must work on **Windows PowerShell 5.1** as well as **PowerShell 7+**.

## Reporting bugs

Open an issue using the **Bug report** template and include:

- Windows version and Windows Terminal version (Store, Preview or unpackaged).
- The exact output of `install.ps1` / `uninstall.ps1`.
- What you expected to see and what you saw instead.
- Redacted snippets only — never paste secrets or personal paths.

## Suggesting features

Use the **Feature request** template. New options should default to the current behaviour so existing users are unaffected.

## Pull requests

1. Fork the repository and create a branch: `git checkout -b fix/short-description`.
2. Make your change and keep it focused.
3. Test safely against a **copy** of your settings:

   ```powershell
   Copy-Item "$env:LOCALAPPDATA\Packages\Microsoft.WindowsTerminal_8wekyb3d8bbwe\LocalState\settings.json" .\test-settings.json
   powershell -ExecutionPolicy Bypass -File .\install.ps1 -SettingsPath .\test-settings.json
   powershell -ExecutionPolicy Bypass -File .\uninstall.ps1 -SettingsPath .\test-settings.json
   ```

   Delete `test-settings.json` and its backups afterwards.
4. Confirm both scripts parse cleanly:

   ```powershell
   Get-ChildItem *.ps1 | ForEach-Object {
     $tokens = $null; $errors = $null
     [void][System.Management.Automation.Language.Parser]::ParseFile($_.FullName, [ref]$tokens, [ref]$errors)
     "{0}: {1} error(s)" -f $_.Name, $errors.Count
   }
   ```

5. Update `README.md` and `index.html` if you add or change an option.
6. Commit, push and open a pull request. Fill in the checklist in the template.

## Code style

- Windows PowerShell 5.1 compatible (no `??`, no `-AsHashtable`, no ternaries).
- `Set-StrictMode -Version 2.0` where practical.
- Never write to `settings.json` unless it was parsed successfully first.
- Keep scripts dependency-free: no modules to install.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
