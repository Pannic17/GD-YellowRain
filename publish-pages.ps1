$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath $PSScriptRoot
try {
    $branch = git branch --show-current
    if ($LASTEXITCODE -ne 0 -or $branch -ne 'main') { throw 'Run this command from main.' }
    $origin = git remote get-url --push origin
    if ($LASTEXITCODE -ne 0 -or $origin -ne 'https://github.com/Pannic17/GD-YellowRain.git') {
        throw 'Unexpected publishing repository.'
    }
    $pending = git status --porcelain
    if ($LASTEXITCODE -ne 0 -or $pending) { throw 'Commit the intended changes before publishing.' }
    git push origin main
    if ($LASTEXITCODE -ne 0) { throw 'Push failed. No deployment requested.' }
    Write-Host 'New commits on main deploy automatically. For a manual rerun, use the Actions page:'
    Write-Host 'https://github.com/Pannic17/GD-YellowRain/actions/workflows/validate.yml'
} finally {
    Pop-Location
}
