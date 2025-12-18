#!/bin/bash
# TypeScript Tutorial Setup Verification Script
# This script verifies that your TypeScript environment is set up correctly

echo "========================================"
echo "TypeScript Setup Verification"
echo "========================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m'

ALL_GOOD=true

# Check Node.js
echo -e "${YELLOW}Checking Node.js...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found!${NC}"
    ALL_GOOD=false
fi

# Check npm
echo -e "${YELLOW}Checking npm...${NC}"
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm: $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm not found!${NC}"
    ALL_GOOD=false
fi

# Check TypeScript (local)
echo -e "${YELLOW}Checking TypeScript (local)...${NC}"
if [ -d "node_modules/typescript" ]; then
    echo -e "${GREEN}✓ TypeScript installed locally${NC}"
else
    echo -e "${RED}✗ TypeScript not installed locally!${NC}"
    echo -e "${YELLOW}  Run: npm install --save-dev typescript${NC}"
    ALL_GOOD=false
fi

# Check TypeScript (global)
echo -e "${YELLOW}Checking TypeScript (global)...${NC}"
if command -v tsc &> /dev/null; then
    TS_VERSION=$(tsc --version)
    echo -e "${GREEN}✓ TypeScript global: $TS_VERSION${NC}"
else
    echo -e "${YELLOW}⚠ TypeScript not installed globally (optional)${NC}"
    echo -e "${YELLOW}  Run: npm install -g typescript${NC}"
fi

# Check ts-node
echo -e "${YELLOW}Checking ts-node...${NC}"
if [ -d "node_modules/ts-node" ]; then
    echo -e "${GREEN}✓ ts-node installed${NC}"
else
    echo -e "${RED}✗ ts-node not installed!${NC}"
    echo -e "${YELLOW}  Run: npm install --save-dev ts-node @types/node${NC}"
    ALL_GOOD=false
fi

# Check tsconfig.json
echo -e "${YELLOW}Checking tsconfig.json...${NC}"
if [ -f "tsconfig.json" ]; then
    echo -e "${GREEN}✓ tsconfig.json exists${NC}"
else
    echo -e "${RED}✗ tsconfig.json not found!${NC}"
    ALL_GOOD=false
fi

# Check directory structure
echo -e "${YELLOW}Checking directory structure...${NC}"
if [ -d "src" ]; then
    echo -e "${GREEN}✓ src/ exists${NC}"
else
    echo -e "${YELLOW}⚠ src/ not found (will be created on first build)${NC}"
fi

if [ -d "dist" ]; then
    echo -e "${GREEN}✓ dist/ exists${NC}"
else
    echo -e "${YELLOW}⚠ dist/ not found (will be created on first build)${NC}"
fi

# Check sample file
echo -e "${YELLOW}Checking sample file...${NC}"
if [ -f "src/index.ts" ]; then
    echo -e "${GREEN}✓ src/index.ts exists${NC}"
else
    echo -e "${YELLOW}⚠ src/index.ts not found${NC}"
fi

# Test compilation
echo ""
echo -e "${YELLOW}Testing TypeScript compilation...${NC}"
if [ "$ALL_GOOD" = true ] && [ -f "src/index.ts" ]; then
    if npm run build > /dev/null 2>&1; then
        echo -e "${GREEN}✓ TypeScript compilation successful!${NC}"
        if [ -f "dist/index.js" ]; then
            echo -e "${GREEN}✓ Output file created: dist/index.js${NC}"
        fi
    else
        echo -e "${RED}✗ Compilation failed!${NC}"
        ALL_GOOD=false
    fi
fi

echo ""
echo "========================================"
if [ "$ALL_GOOD" = true ]; then
    echo -e "${GREEN}✓ Setup Verification Complete!${NC}"
    echo -e "${CYAN}You're ready to start learning TypeScript! 🚀${NC}"
else
    echo -e "${YELLOW}⚠ Setup incomplete. Please fix the issues above.${NC}"
    echo -e "${YELLOW}Run the setup script: ./setup.sh${NC}"
fi
echo "========================================"
echo ""

