#!/bin/bash
# TypeScript Tutorial Setup Script for Linux/Mac
# This script sets up a TypeScript development environment for beginners

echo "========================================"
echo "TypeScript Tutorial Setup"
echo "========================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo -e "${YELLOW}Checking for Node.js...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js found: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js is not installed!${NC}"
    echo -e "${RED}Please install Node.js from https://nodejs.org/${NC}"
    exit 1
fi

# Check if npm is installed
echo -e "${YELLOW}Checking for npm...${NC}"
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm found: $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm is not installed!${NC}"
    exit 1
fi

echo ""

# Initialize package.json if it doesn't exist
if [ ! -f "package.json" ]; then
    echo -e "${YELLOW}Creating package.json...${NC}"
    npm init -y
    echo -e "${GREEN}✓ package.json created${NC}"
else
    echo -e "${GREEN}✓ package.json already exists${NC}"
fi

# Install TypeScript as a dev dependency
echo ""
echo -e "${YELLOW}Installing TypeScript...${NC}"
npm install --save-dev typescript
echo -e "${GREEN}✓ TypeScript installed${NC}"

# Install TypeScript compiler globally (optional but helpful)
echo ""
echo -e "${YELLOW}Installing TypeScript globally (optional)...${NC}"
npm install -g typescript
echo -e "${GREEN}✓ TypeScript installed globally${NC}"

# Install ts-node for running TypeScript directly
echo ""
echo -e "${YELLOW}Installing ts-node...${NC}"
npm install --save-dev ts-node @types/node
echo -e "${GREEN}✓ ts-node installed${NC}"

# Create tsconfig.json if it doesn't exist
if [ ! -f "tsconfig.json" ]; then
    echo ""
    echo -e "${YELLOW}Creating tsconfig.json...${NC}"
    cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
EOF
    echo -e "${GREEN}✓ tsconfig.json created${NC}"
else
    echo -e "${GREEN}✓ tsconfig.json already exists${NC}"
fi

# Create directory structure
echo ""
echo -e "${YELLOW}Creating directory structure...${NC}"

directories=("src" "dist" "examples" "exercises")
for dir in "${directories[@]}"; do
    if [ ! -d "$dir" ]; then
        mkdir -p "$dir"
        echo -e "${GREEN}✓ Created directory: $dir${NC}"
    else
        echo -e "${GREEN}✓ Directory already exists: $dir${NC}"
    fi
done

# Create a sample TypeScript file
if [ ! -f "src/index.ts" ]; then
    echo ""
    echo -e "${YELLOW}Creating sample TypeScript file...${NC}"
    cat > src/index.ts << 'EOF'
// Welcome to TypeScript!
// This is your first TypeScript file

function greet(name: string): string {
    return `Hello, ${name}! Welcome to TypeScript.`;
}

const message: string = greet("TypeScript Learner");
console.log(message);

// Try compiling this file with: tsc
// Or run it directly with: npx ts-node src/index.ts
EOF
    echo -e "${GREEN}✓ Created src/index.ts${NC}"
fi

# Update package.json with useful scripts
echo ""
echo -e "${YELLOW}Adding npm scripts to package.json...${NC}"

# Use node to update package.json
node << 'NODE_SCRIPT'
const fs = require('fs');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));

if (!packageJson.scripts) {
    packageJson.scripts = {};
}

packageJson.scripts.build = "tsc";
packageJson.scripts.start = "node dist/index.js";
packageJson.scripts.dev = "ts-node src/index.ts";
packageJson.scripts.watch = "tsc --watch";
packageJson.scripts.clean = "rm -rf dist";

fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));
NODE_SCRIPT

echo -e "${GREEN}✓ Added npm scripts${NC}"

# Create a .gitignore file
if [ ! -f ".gitignore" ]; then
    echo ""
    echo -e "${YELLOW}Creating .gitignore...${NC}"
    cat > .gitignore << 'EOF'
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
EOF
    echo -e "${GREEN}✓ Created .gitignore${NC}"
fi

# Display setup summary
echo ""
echo "========================================"
echo -e "${GREEN}Setup Complete! ✓${NC}"
echo "========================================"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Open src/index.ts in your editor"
echo "2. Compile TypeScript: npm run build"
echo "3. Run the compiled code: npm start"
echo "4. Or run directly: npm run dev"
echo "5. Watch mode: npm run watch"
echo ""
echo -e "${CYAN}Happy coding! 🚀${NC}"
echo ""

