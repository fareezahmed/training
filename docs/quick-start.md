# Quick Start Guide

Get up and running with TypeScript in 5 minutes!

## 🚀 Fast Setup

### Windows:
```powershell
.\setup.ps1
```

### Linux/Mac:
```bash
chmod +x setup.sh
./setup.sh
```

## ✅ Verify Setup

### Windows:
```powershell
.\verify-setup.ps1
```

### Linux/Mac:
```bash
chmod +x verify-setup.sh
./verify-setup.sh
```

## 📝 Your First Steps

1. **Edit the sample file:**
   ```bash
   # Open src/index.ts in your editor
   ```

2. **Compile TypeScript:**
   ```bash
   npm run build
   ```

3. **Run the code:**
   ```bash
   npm start
   ```

   Or run directly without compilation:
   ```bash
   npm run dev
   ```

## 📚 Available Commands

| Command | Description |
|---------|-------------|
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run compiled JavaScript |
| `npm run dev` | Run TypeScript directly (no compilation) |
| `npm run watch` | Auto-compile on file changes |
| `npm run clean` | Remove compiled files |

## 📁 Project Structure

```
typescript-tutorial/
├── src/              # Your TypeScript files go here
├── dist/             # Compiled JavaScript (auto-generated)
├── examples/         # Example code
├── exercises/        # Practice exercises
├── setup.ps1         # Windows setup script
├── setup.sh          # Linux/Mac setup script
├── verify-setup.ps1  # Windows verification
├── verify-setup.sh   # Linux/Mac verification
├── tsconfig.json     # TypeScript configuration
└── package.json      # Project configuration
```

## 🎯 Next Steps

1. ✅ Complete setup
2. 📖 Read `TypeScript-Tutorial-Plan.md`
3. 💻 Start Module 1
4. 🎓 Practice with exercises

## 🆘 Need Help?

### Manual Directory Creation

If you need to create directories manually:

**Windows (PowerShell):**
```powershell
# Use helper script
.\create-directories.ps1

# Or create one by one
mkdir src; mkdir dist; mkdir examples; mkdir exercises
```

**Linux/Mac:**
```bash
# Use helper script
chmod +x create-directories.sh
./create-directories.sh

# Or create all at once
mkdir -p src dist examples exercises
```

### Other Resources

- **Setup Issues?** See `SETUP-README.md`
- **Tutorial Plan?** See `TypeScript-Tutorial-Plan.md`
- **TypeScript Docs:** https://www.typescriptlang.org/docs/

---

**Ready to code?** Open `src/index.ts` and start learning! 🎉

