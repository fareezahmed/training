# TypeScript Tutorial Setup Guide

This guide will help you set up your TypeScript development environment for the tutorial.

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (version 14 or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`
- **npm** (comes with Node.js)
  - Verify installation: `npm --version`

## Quick Setup

### Option 1: Automated Setup (Recommended)

#### For Windows (PowerShell):
```powershell
.\setup.ps1
```

#### For Linux/Mac:
```bash
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

1. **Initialize the project:**
   ```bash
   npm init -y
   ```

2. **Install TypeScript:**
   ```bash
   npm install --save-dev typescript
   npm install -g typescript
   ```

3. **Install ts-node (for running TypeScript directly):**
   ```bash
   npm install --save-dev ts-node @types/node
   ```

4. **Create project structure:**
   
   **For Windows (PowerShell):**
   ```powershell
   # Option 1: Use the helper script
   .\create-directories.ps1
   
   # Option 2: Create manually (one by one)
   mkdir src; mkdir dist; mkdir examples; mkdir exercises
   
   # Option 3: Create all at once
   @("src", "dist", "examples", "exercises") | ForEach-Object { New-Item -ItemType Directory -Path $_ -Force }
   ```
   
   **For Linux/Mac:**
   ```bash
   # Option 1: Use the helper script
   chmod +x create-directories.sh
   ./create-directories.sh
   
   # Option 2: Create manually
   mkdir -p src dist examples exercises
   ```

5. **The `tsconfig.json` file is already provided** - no need to create it manually!

## Project Structure

After setup, your project will look like this:

```
typescript-tutorial/
├── src/              # Your TypeScript source files
├── dist/             # Compiled JavaScript output
├── examples/         # Example code files
├── exercises/        # Practice exercises
├── package.json      # Project configuration
├── tsconfig.json     # TypeScript configuration
└── .gitignore        # Git ignore file
```

## Available Commands

After setup, you can use these npm scripts:

- **`npm run build`** - Compile TypeScript to JavaScript
- **`npm start`** - Run the compiled JavaScript
- **`npm run dev`** - Run TypeScript directly (no compilation needed)
- **`npm run watch`** - Watch for changes and auto-compile
- **`npm run clean`** - Remove the dist folder

## Your First TypeScript File

A sample file `src/index.ts` is created during setup. You can:

1. **Edit it:**
   ```typescript
   // src/index.ts
   function greet(name: string): string {
       return `Hello, ${name}!`;
   }
   
   console.log(greet("World"));
   ```

2. **Compile it:**
   ```bash
   npm run build
   ```

3. **Run it:**
   ```bash
   npm start
   ```

   Or run directly without compilation:
   ```bash
   npm run dev
   ```

## TypeScript Configuration

The `tsconfig.json` file includes:

- **Strict mode enabled** - Better type safety
- **Source maps** - For debugging
- **Modern ES2020 target** - Latest JavaScript features
- **CommonJS modules** - Node.js compatible

### Key Settings Explained:

- `target`: The JavaScript version to compile to
- `module`: Module system to use
- `strict`: Enable all strict type checking options
- `outDir`: Where compiled files go
- `rootDir`: Where source files are located

## IDE Setup

### Visual Studio Code (Recommended)

1. Install the **TypeScript** extension (built-in)
2. Open the project folder
3. TypeScript will automatically detect `tsconfig.json`

### Other Editors

- **WebStorm**: Full TypeScript support out of the box
- **Sublime Text**: Install TypeScript package
- **Atom**: Install atom-typescript package

## Troubleshooting

### "Command not found: tsc"

If you get this error, TypeScript might not be installed globally:
```bash
npm install -g typescript
```

Or use npx:
```bash
npx tsc --version
```

### "Cannot find module" errors

Make sure you've run:
```bash
npm install
```

### Type errors in VS Code

1. Restart VS Code
2. Run: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

## Next Steps

1. ✅ Complete the setup
2. 📖 Read the tutorial plan: `TypeScript-Tutorial-Plan.md`
3. 💻 Start with Module 1: Introduction to TypeScript
4. 🎯 Practice with the exercises

## Getting Help

- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **TypeScript Playground**: https://www.typescriptlang.org/play
- **Stack Overflow**: Tag your questions with `typescript`

## Verification

To verify everything is set up correctly:

```bash
# Check TypeScript version
npx tsc --version

# Compile the sample file
npm run build

# Run the compiled code
npm start

# Or run directly
npm run dev
```

If all commands work without errors, you're ready to start learning TypeScript! 🎉

---

**Happy Learning!** 🚀

