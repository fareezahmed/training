# Quick script to create TypeScript tutorial directories
# Run this if you need to create directories manually

$directories = @("src", "dist", "examples", "exercises")

Write-Host "Creating directories..." -ForegroundColor Yellow

foreach ($dir in $directories) {
    if (-not (Test-Path $dir)) {
        try {
            New-Item -ItemType Directory -Path $dir -Force | Out-Null
            Write-Host "✓ Created: $dir" -ForegroundColor Green
        } catch {
            Write-Host "✗ Failed to create: $dir" -ForegroundColor Red
            Write-Host "  Error: $_" -ForegroundColor Red
        }
    } else {
        Write-Host "✓ Already exists: $dir" -ForegroundColor Cyan
    }
}

Write-Host ""
Write-Host "Done!" -ForegroundColor Green

