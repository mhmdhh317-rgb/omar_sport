#!/bin/bash
# Omar Sport demo for macOS / Linux. On macOS: double-click (or: bash start-demo.command)
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Install it from https://nodejs.org then run this again."
  open "https://nodejs.org" 2>/dev/null || true
  read -r -p "Press Enter to close"
  exit 1
fi
if [ ! -d node_modules ]; then
  echo "Installing packages for the first time..."
  npm install --no-audit --no-fund || { read -r -p "npm install failed. Press Enter"; exit 1; }
fi
node scripts/demo.mjs
