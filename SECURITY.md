# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.0.x   | ✅        |

## Reporting a vulnerability

Please **do not** open a public issue for security problems.

Report them privately through GitHub:

1. Go to the repository's **Security** tab.
2. Click **Report a vulnerability** (GitHub Security Advisories).
3. Describe the issue, the affected script, and how to reproduce it.

You can expect an initial response within a few days. If the report is valid, a fix and an advisory will be published together.

## What this project does

- It consists of PowerShell scripts (`install.ps1`, `uninstall.ps1`) and a static website.
- The scripts only read and write the Windows Terminal `settings.json` file.
- They do not download anything, execute remote code, modify the registry, or touch system files.

If you find a way for any file in this repository to escape that scope, please report it.
