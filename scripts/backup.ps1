$ErrorActionPreference = "Stop"

$backupDirectory = Join-Path (Split-Path -Parent $PSScriptRoot) "backups"
New-Item -ItemType Directory -Path $backupDirectory -Force | Out-Null
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backupPath = Join-Path $backupDirectory "talaba-plus-$timestamp.sql"

docker compose exec --no-TTY postgres sh -c 'pg_dump --username="$POSTGRES_USER" "$POSTGRES_DB"' |
    Out-File -FilePath $backupPath -Encoding utf8

if ($LASTEXITCODE -ne 0 -or -not (Test-Path $backupPath) -or (Get-Item $backupPath).Length -eq 0) {
    throw "PostgreSQL backup failed; inspect Docker Compose and database status."
}

Write-Output "Backup created: $backupPath"
