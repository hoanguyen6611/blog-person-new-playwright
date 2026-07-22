#!/bin/bash

# Blog Person Automation Tests - Installation Helper

echo "==================================="
echo "Blog Person - Automation Tests Setup"
echo "==================================="

# Check Node.js version
echo ""
echo "[1/5] Checking Node.js installation..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "✓ Node.js $NODE_VERSION found"
else
    echo "✗ Node.js not found. Please install Node.js 18 or higher"
    exit 1
fi

# Check npm version
echo ""
echo "[2/5] Checking npm installation..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo "✓ npm $NPM_VERSION found"
else
    echo "✗ npm not found"
    exit 1
fi

# Clean npm cache if needed
echo ""
echo "[3/5] Cleaning npm cache..."
npm cache verify 2>/dev/null || true

# Install dependencies
echo ""
echo "[4/5] Installing dependencies..."
npm install --prefer-offline --no-audit

# Install Playwright browsers
echo ""
echo "[5/5] Installing Playwright browsers..."
npx playwright install

echo ""
echo "==================================="
echo "✓ Setup completed successfully!"
echo "==================================="
echo ""
echo "Next steps:"
echo "  • Run smoke tests:     npm run test:smoke"
echo "  • Run regression tests: npm run test:regression"
echo "  • Run all tests:       npm test"
echo "  • View test report:    npm run report"
echo ""
