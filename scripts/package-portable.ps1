param(
    [string]$ExecutablePath = 'src-tauri/target/release/lockbox-local.exe',
    [string]$OutputDirectory = 'artifacts'
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path $PSScriptRoot -Parent
if (-not [IO.Path]::IsPathRooted($ExecutablePath)) {
    $ExecutablePath = Join-Path $projectRoot $ExecutablePath
}
if (-not [IO.Path]::IsPathRooted($OutputDirectory)) {
    $OutputDirectory = Join-Path $projectRoot $OutputDirectory
}
if (-not (Test-Path -LiteralPath $ExecutablePath -PathType Leaf)) {
    throw "Executavel nao encontrado: $ExecutablePath. Execute o build Tauri --no-bundle primeiro."
}

$version = (Get-Content -LiteralPath (Join-Path $projectRoot 'package.json') -Raw | ConvertFrom-Json).version
$name = "Lockbox-Local-Original-Recompilado-$version-windows-x64-portable"
$packageDirectory = Join-Path $OutputDirectory $name
New-Item -ItemType Directory -Path $packageDirectory -Force | Out-Null
Copy-Item -LiteralPath $ExecutablePath -Destination (Join-Path $packageDirectory 'Lockbox Local Original Recompilado.exe') -Force
Copy-Item -LiteralPath (Join-Path $projectRoot 'LICENSE') -Destination (Join-Path $packageDirectory 'LICENSE.txt') -Force
Copy-Item -LiteralPath (Join-Path $projectRoot 'docs/PORTATIL.txt') -Destination (Join-Path $packageDirectory 'LEIA-ME.txt') -Force

$archive = Join-Path $OutputDirectory "$name.zip"
Compress-Archive -LiteralPath $packageDirectory -DestinationPath $archive -Force
$hash = (Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant()
[IO.File]::WriteAllText("$archive.sha256", "$hash  $name.zip`n")
Write-Host "Pacote criado: $archive"
