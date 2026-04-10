#!/bin/bash
set -e

cd "$(dirname "$0")/.."

echo "Installing dependencies..."
npm install

echo "Starting dev server..."
npm run dev &
DEV_PID=$!

echo "✓ Environment ready — open http://localhost:3000"
echo "Dev server PID: $DEV_PID"
