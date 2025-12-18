# TypeScript Tutorial Setup Verification Script
# This script verifies that your TypeScript environment is set up correctly

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "TypeScript Setup Verification" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found!" -ForegroundColor Red
    $allGood = $false
}

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found!" -ForegroundColor Red
    $allGood = $false
}

# Check TypeScript (local)
Write-Host "Checking TypeScript (local)..." -ForegroundColor Yellow
if (Test-Path "node_modules\typescript") {
    $tsVersion = npm list typescript 2>$null | Select-String "typescript@"
    Write-Host "✓ TypeScript installed locally" -ForegroundColor Green
} else {
    Write-Host "✗ TypeScript not installed locally!" -ForegroundColor Red
    Write-Host "  Run: npm install --save-dev typescript" -ForegroundColor Yellow
    $allGood = $false
}

# Check TypeScript (global)
Write-Host "Checking TypeScript (global)..." -ForegroundColor Yellow
try {
    $tsGlobalVersion = tsc --version
    Write-Host "✓ TypeScript global: $tsGlobalVersion" -ForegroundColor Green
} catch {
    Write-Host "⚠ TypeScript not installed globally (optional)" -ForegroundColor Yellow
    Write-Host "  Run: npm install -g typescript" -ForegroundColor Yellow
}

# Check ts-node
Write-Host "Checking ts-node..." -ForegroundColor Yellow
if (Test-Path "node_modules\ts-node") {
    Write-Host "✓ ts-node installed" -ForegroundColor Green
} else {
    Write-Host "✗ ts-node not installed!" -ForegroundColor Red
    Write-Host "  Run: npm install --save-dev ts-node @types/node" -ForegroundColor Yellow
    $allGood = $false
}

# Check tsconfig.json
Write-Host "Checking tsconfig.json..." -ForegroundColor Yellow
if (Test-Path "tsconfig.json") {
    Write-Host "✓ tsconfig.json exists" -ForegroundColor Green
} else {
    Write-Host "✗ tsconfig.json not found!" -ForegroundColor Red
    $allGood = $false
}

# Check directory structure
Write-Host "Checking directory structure..." -ForegroundColor Yellow
$directories = @("src", "dist")
foreach ($dir in $directories) {
    if (Test-Path $dir) {
        Write-Host "✓ $dir/ exists" -ForegroundColor Green
    } else {
        Write-Host "⚠ $dir/ not found (will be created on first build)" -ForegroundColor Yellow
    }
}

# Check sample file
Write-Host "Checking sample file..." -ForegroundColor Yellow
if (Test-Path "src\index.ts") {
    Write-Host "✓ src/index.ts exists" -ForegroundColor Green
} else {
    Write-Host "⚠ src/index.ts not found" -ForegroundColor Yellow
}

# Test compilation
Write-Host ""
Write-Host "Testing TypeScript compilation..." -ForegroundColor Yellow
if ($allGood -and (Test-Path "src\index.ts")) {
    try {
        npm run build 2>&1 | Out-Null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ TypeScript compilation successful!" -ForegroundColor Green
            if (Test-Path "dist\index.js") {
                Write-Host "✓ Output file created: dist/index.js" -ForegroundColor Green
            }
        } else {
            Write-Host "✗ Compilation failed!" -ForegroundColor Red
            $allGood = $false
        }
    } catch {
        Write-Host "✗ Compilation error!" -ForegroundColor Red
        $allGood = $false
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
if ($allGood) {
    Write-Host "✓ Setup Verification Complete!" -ForegroundColor Green
    Write-Host "You're ready to start learning TypeScript! 🚀" -ForegroundColor Cyan
} else {
    Write-Host "⚠ Setup incomplete. Please fix the issues above." -ForegroundColor Yellow
    Write-Host "Run the setup script: .\setup.ps1" -ForegroundColor Yellow
}
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

