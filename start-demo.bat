@echo off
chcp 65001 >nul
title Omar Sport - Demo
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js is not installed. Download it from https://nodejs.org ^(LTS^), install it, then run this file again.
  echo يجب تثبيت Node.js من https://nodejs.org ثم تشغيل هذا الملف مرة أخرى
  echo.
  start "" https://nodejs.org
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing packages for the first time - please wait...
  echo جارٍ تثبيت الحزم لأول مرة، انتظر قليلًا...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

node scripts\demo.mjs
pause
