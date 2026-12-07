param(
    [string]$Message = 'Publish Yellow Rain design archive'
)

$ErrorActionPreference = 'Stop'
$projectRoot = $PSScriptRoot
$repository = 'https://github.com/Pannic17/GD-YellowRain.git'

function Invoke-GitChecked {
    param([string[]]$GitArguments)
    & git @GitArguments
    if ($LASTEXITCODE -ne 0) { throw "Git failed with exit code $LASTEXITCODE" }
}

Push-Location -LiteralPath $projectRoot
try {
    & npm.cmd run build
    if ($LASTEXITCODE -ne 0) { throw 'Website validation failed; nothing was published.' }
} finally {
    Pop-Location
}

$remoteBranch = & git ls-remote --heads $repository refs/heads/gh-pages
if ($LASTEXITCODE -ne 0) { throw 'Cannot inspect publishing branch.' }
$publishDirectory = Join-Path ([IO.Path]::GetTempPath()) ('yellow-rain-pages-' + [guid]::NewGuid().ToString('N'))
if ($remoteBranch) {
    Invoke-GitChecked -GitArguments @('clone', '--branch', 'gh-pages', '--single-branch', $repository, $publishDirectory)
    $resolvedCheckout = (& git -C $publishDirectory rev-parse --show-toplevel).Trim().Replace([IO.Path]::AltDirectorySeparatorChar, [IO.Path]::DirectorySeparatorChar)
    if ($LASTEXITCODE -ne 0 -or $resolvedCheckout -ne [IO.Path]::GetFullPath($publishDirectory).TrimEnd([IO.Path]::DirectorySeparatorChar)) { throw 'Unexpected publishing checkout.' }
    Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'rm', '-r', '-q', '--ignore-unmatch', '--', '.')
} else {
    New-Item -ItemType Directory -Path $publishDirectory | Out-Null
    Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'init', '--initial-branch=gh-pages')
    Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'remote', 'add', 'origin', $repository)
}
Get-ChildItem -LiteralPath (Join-Path $projectRoot 'dist') -Force |
    Copy-Item -Destination $publishDirectory -Recurse -Force
Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'add', '--all')
& git -C $publishDirectory diff --cached --quiet
$diffExitCode = $LASTEXITCODE
if ($diffExitCode -gt 1) { throw 'Cannot inspect staged website changes.' }
if ($diffExitCode -eq 1) {
    Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'commit', '-m', $Message)
    Invoke-GitChecked -GitArguments @('-C', $publishDirectory, 'push', '--set-upstream', 'origin', 'gh-pages')
} else {
    Write-Host 'Website is already up to date.'
}
Write-Host 'Publishing branch updated. Check GitHub Pages settings and deployment status.'
Write-Host 'Expected URL: https://pannic17.github.io/GD-YellowRain/'
Write-Host "Publishing checkout retained at: $publishDirectory"
