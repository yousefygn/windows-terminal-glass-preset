<#
.SYNOPSIS
    Gives Windows Terminal a frosted-glass (acrylic) look.

.DESCRIPTION
    Merges a small set of appearance keys into the existing profiles.defaults
    block of your Windows Terminal settings.json. Every other setting is kept
    as it is, and a timestamped backup of the original file is written next to
    it before anything is changed.

    The keys that are applied:
        opacity             50
        useAcrylic          true
        useAcrylicInTabRow  true
        padding             12, 10, 12, 10
        font                Cascadia Mono 11   (only with -WithFont)

.PARAMETER SettingsPath
    Path to the settings.json to edit. By default the Store, Preview and
    unpackaged install locations are checked, in that order.

.PARAMETER WithFont
    Also switch the terminal font to Cascadia Mono 11.

.PARAMETER NoBackup
    Do not write a .bak file next to settings.json.

.PARAMETER Launch
    Start Windows Terminal after applying the settings.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -Launch

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -WithFont -SettingsPath .\test\settings.json
#>
[CmdletBinding()]
param(
    [string]$SettingsPath,
    [switch]$WithFont,
    [switch]$NoBackup,
    [switch]$Launch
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

function Set-JsonProperty {
    param($Object, [string]$Name, $Value)
    if ($Object.PSObject.Properties[$Name]) {
        $Object.$Name = $Value
    }
    else {
        $Object | Add-Member -MemberType NoteProperty -Name $Name -Value $Value
    }
}

function Get-OrAdd-Object {
    param($Object, [string]$Name)
    if ($Object.PSObject.Properties[$Name] -and $Object.$Name) {
        return $Object.$Name
    }
    $child = New-Object psobject
    Set-JsonProperty -Object $Object -Name $Name -Value $child
    return $child
}

if (-not $SettingsPath) { $SettingsPath = Resolve-SettingsPath }
if (-not (Test-Path -LiteralPath $SettingsPath)) {
    throw "settings.json was not found. Start Windows Terminal once so it creates one, then run this script again. Looked for: $SettingsPath"
}
$SettingsPath = (Resolve-Path -LiteralPath $SettingsPath).Path

$raw = Get-Content -LiteralPath $SettingsPath -Raw
if (-not $raw -or -not $raw.Trim()) {
    throw "'$SettingsPath' is empty. Open Windows Terminal once, close it, then run this script again."
}

try {
    $settings = $raw | ConvertFrom-Json
}
catch {
    throw "Could not parse '$SettingsPath' as JSON, so nothing was changed. Fix the file in Windows Terminal first. Details: $($_.Exception.Message)"
}
if (-not $settings) { $settings = New-Object psobject }

if ($settings.PSObject.Properties['profiles'] -and $settings.profiles -is [System.Collections.IList]) {
    throw "Legacy array-style 'profiles' format detected in '$SettingsPath'. Open Windows Terminal once so it converts the file to the current format, then run this script again. Nothing was changed."
}

$profiles = Get-OrAdd-Object -Object $settings -Name 'profiles'
$defaults = Get-OrAdd-Object -Object $profiles -Name 'defaults'

$changes = [ordered]@{
    'opacity'            = 50
    'useAcrylic'         = $true
    'useAcrylicInTabRow' = $true
    'padding'            = '12, 10, 12, 10'
}
foreach ($key in $changes.Keys) {
    Set-JsonProperty -Object $defaults -Name $key -Value $changes[$key]
}

if ($WithFont) {
    $font = Get-OrAdd-Object -Object $defaults -Name 'font'
    Set-JsonProperty -Object $font -Name 'face' -Value 'Cascadia Mono'
    Set-JsonProperty -Object $font -Name 'size' -Value 11
}

if (-not $NoBackup) {
    $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
    $backup = '{0}.glass-backup-{1}.bak' -f $SettingsPath, $stamp
    Copy-Item -LiteralPath $SettingsPath -Destination $backup -Force
    Write-Host "Backup written: $backup"
}

$json = $settings | ConvertTo-Json -Depth 100
$utf8 = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($SettingsPath, $json + [Environment]::NewLine, $utf8)

# Fail loudly instead of leaving a broken file behind.
$null = (Get-Content -LiteralPath $SettingsPath -Raw | ConvertFrom-Json)

Write-Host "Glass settings applied to: $SettingsPath"
Write-Host 'Open a new Windows Terminal window to see the effect.'

if ($Launch) {
    Start-Process -FilePath 'explorer.exe' -ArgumentList 'shell:AppsFolder\Microsoft.WindowsTerminal_8wekyb3d8bbwe!App'
}
