$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath $PSScriptRoot
try {
    & python scripts/publish_pages.py
    if ($LASTEXITCODE -ne 0) { throw 'Pages publication failed. The local commit is retained.' }
} finally {
    Pop-Location
}
