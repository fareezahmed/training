# TypeScript Tutorial Setup Script for Windows
# This script sets up a TypeScript development environment for beginners

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "TypeScript Tutorial Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking for Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

# Check if npm is installed
Write-Host "Checking for npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm found: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm is not installed!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Initialize package.json if it doesn't exist
if (-not (Test-Path "package.json")) {
    Write-Host "Creating package.json..." -ForegroundColor Yellow
    npm init -y
    Write-Host "✓ package.json created" -ForegroundColor Green
} else {
    Write-Host "✓ package.json already exists" -ForegroundColor Green
}

# Install TypeScript as a dev dependency
Write-Host ""
Write-Host "Installing TypeScript..." -ForegroundColor Yellow
npm install --save-dev typescript
Write-Host "✓ TypeScript installed" -ForegroundColor Green

# Install TypeScript compiler globally (optional but helpful)
Write-Host ""
Write-Host "Installing TypeScript globally (optional)..." -ForegroundColor Yellow
npm install -g typescript
Write-Host "✓ TypeScript installed globally" -ForegroundColor Green

# Install ts-node for running TypeScript directly
Write-Host ""
Write-Host "Installing ts-node..." -ForegroundColor Yellow
npm install --save-dev ts-node @types/node
Write-Host "✓ ts-node installed" -ForegroundColor Green

# Create tsconfig.json if it doesn't exist
if (-not (Test-Path "tsconfig.json")) {
    Write-Host ""
    Write-Host "Creating tsconfig.json..." -ForegroundColor Yellow
    
    $tsconfig = @{
        compilerOptions = @{
            target = "ES2020"
            module = "commonjs"
            lib = @("ES2020")
            outDir = "./dist"
            rootDir = "./src"
            strict = $true
            esModuleInterop = $true
            skipLibCheck = $true
            forceConsistentCasingInFileNames = $true
            resolveJsonModule = $true
            moduleResolution = "node"
            declaration = $true
            declarationMap = $true
            sourceMap = $true
        }
        include = @("src/**/*")
        exclude = @("node_modules", "dist")
    } | ConvertTo-Json -Depth 10
    
    $tsconfig | Out-File -FilePath "tsconfig.json" -Encoding utf8
    Write-Host "✓ tsconfig.json created" -ForegroundColor Green
} else {
    Write-Host "✓ tsconfig.json already exists" -ForegroundColor Green
}

# Create directory structure
Write-Host ""
Write-Host "Creating directory structure..." -ForegroundColor Yellow

$directories = @("src", "dist", "examples", "exercises")
foreach ($dir in $directories) {
    if (-not (Test-Path $dir)) {
        try {
            New-Item -ItemType Directory -Path $dir -Force | Out-Null
            Write-Host "✓ Created directory: $dir" -ForegroundColor Green
        } catch {
            Write-Host "✗ Failed to create directory: $dir" -ForegroundColor Red
            Write-Host "  Error: $_" -ForegroundColor Red
        }
    } else {
        Write-Host "✓ Directory already exists: $dir" -ForegroundColor Green
    }
}

# Create a sample TypeScript file
if (-not (Test-Path "src/index.ts")) {
    Write-Host ""
    Write-Host "Creating sample TypeScript file..." -ForegroundColor Yellow
    
    $sampleCode = @"
// Welcome to TypeScript!
// This is your first TypeScript file

function greet(name: string): string {
    return `Hello, ${name}! Welcome to TypeScript.`;
}

const message: string = greet("TypeScript Learner");
console.log(message);

// Try compiling this file with: tsc
// Or run it directly with: npx ts-node src/index.ts
"@
    
    $sampleCode | Out-File -FilePath "src/index.ts" -Encoding utf8
    Write-Host "✓ Created src/index.ts" -ForegroundColor Green
}

# Update package.json with useful scripts
Write-Host ""
Write-Host "Adding npm scripts to package.json..." -ForegroundColor Yellow

$packageJson = Get-Content "package.json" | ConvertFrom-Json

if (-not $packageJson.scripts) {
    $packageJson | Add-Member -MemberType NoteProperty -Name "scripts" -Value @{}
}

$packageJson.scripts.build = "tsc"
$packageJson.scripts.start = "node dist/index.js"
$packageJson.scripts.dev = "ts-node src/index.ts"
$packageJson.scripts.watch = "tsc --watch"
$packageJson.scripts.clean = "if exist dist rmdir /s /q dist"

$packageJson | ConvertTo-Json -Depth 10 | Out-File -FilePath "package.json" -Encoding utf8
Write-Host "✓ Added npm scripts" -ForegroundColor Green

# Create a .gitignore file
if (-not (Test-Path ".gitignore")) {
    Write-Host ""
    Write-Host "Creating .gitignore..." -ForegroundColor Yellow
    
    $gitignore = @"
# Dependencies
node_modules/

# Build output
dist/
build/
*.js.map

# TypeScript
*.tsbuildinfo

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
"@
    
    $gitignore | Out-File -FilePath ".gitignore" -Encoding utf8
    Write-Host "✓ Created .gitignore" -ForegroundColor Green
}

# Display setup summary
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete! ✓" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Open src/index.ts in your editor" -ForegroundColor White
Write-Host "2. Compile TypeScript: npm run build" -ForegroundColor White
Write-Host "3. Run the compiled code: npm start" -ForegroundColor White
Write-Host "4. Or run directly: npm run dev" -ForegroundColor White
Write-Host "5. Watch mode: npm run watch" -ForegroundColor White
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Cyan
Write-Host ""

