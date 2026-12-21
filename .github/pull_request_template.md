## Summary

<!-- What does this PR change and why? -->

## Checklist

- [ ] `install.ps1` and `uninstall.ps1` parse with 0 errors (`[System.Management.Automation.Language.Parser]::ParseFile`)
- [ ] Tested against a copy of `settings.json` using `-SettingsPath`
- [ ] Existing settings (profiles, schemes, actions, keybindings) are preserved
- [ ] Tested in Windows PowerShell 5.1 (and PowerShell 7+ if available)
- [ ] No personal settings, backups or secrets added
- [ ] README / landing page updated if behaviour or options changed
