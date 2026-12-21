<#
.SYNOPSIS
    Reverts the Windows Terminal glass preset.

.DESCRIPTION
    Restores the newest settings.json.glass-backup-*.bak file that install.ps1
    created next to settings.json. If no backup exists, the keys that the
    preset sets are removed instead.

.PARAMETER SettingsPath
    Path to the settings.json to restore. By default the Store, Preview and
    unpackaged install locations are checked, in that order.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
#>
[CmdletBinding()]
param(
    [string]$SettingsPath
)

Set-StrictMode -Version 2.0
$ErrorActionPreference = 'Stop'

function Resolve-SettingsPath {
    $candidates = @(
        (Join-Path $env:LOCALAPPDATA 'Packages\Microsoft.WindowsTerminal_8wekyb3d8bbwe\LocalState\settings.json'),
        (Join-Path $env:LOCALAPPDATA 'Packages\Microsoft.WindowsTerminalPreview_8wekyb3d8bbwe\LocalState\settings.json'),
        (Join-Path $env:LOCALAPPDATA 'Microsoft\Windows Terminal\settings.json')
    )
    foreach ($candidate in $candidates) {
        if (Test-Path -LiteralPath $candidate) { return $candidate }
    }
    return $candidates[0]
}

if (-not $SettingsPath) { $SettingsPath = Resolve-SettingsPath }
if (-not (Test-Path -LiteralPath $SettingsPath)) {
    throw "settings.json was not found at: $SettingsPath"
}
$SettingsPath = (Resolve-Path -LiteralPath $SettingsPath).Path

$directory = [System.IO.Path]::GetDirectoryName($SettingsPath)
$leaf = [System.IO.Path]::GetFileName($SettingsPath)
$backups = @(Get-ChildItem -LiteralPath $directory -Filter "${leaf}.glass-backup-*.bak" -File -ErrorAction SilentlyContinue |
    Sort-Object -Property LastWriteTime -Descending)

if ($backups.Count -gt 0) {
    Copy-Item -LiteralPath $backups[0].FullName -Destination $SettingsPath -Force
    Write-Host "Restored: $($backups[0].FullName)"
}
else {
    Write-Host 'No backup found, removing the preset keys instead.'

    $raw = Get-Content -LiteralPath $SettingsPath -Raw
    if (-not $raw -or -not $raw.Trim()) { throw "'$SettingsPath' is empty." }

    try { $settings = $raw | ConvertFrom-Json }
    catch { throw "Could not parse '$SettingsPath' as JSON, so nothing was changed." }

    if ($settings.PSObject.Properties['profiles'] -and
        $settings.profiles.PSObject.Properties['defaults'] -and
        $settings.profiles.defaults) {
        $defaults = $settings.profiles.defaults
        foreach ($key in @('opacity', 'useAcrylic', 'useAcrylicInTabRow', 'padding')) {
            if ($defaults.PSObject.Properties[$key]) {
                $defaults.PSObject.Properties.Remove($key)
            }
        }
        $json = $settings | ConvertTo-Json -Depth 100
        $utf8 = New-Object System.Text.UTF8Encoding($false)
        [System.IO.File]::WriteAllText($SettingsPath, $json + [Environment]::NewLine, $utf8)
    }
}

Write-Host 'Open a new Windows Terminal window to see the change.'
