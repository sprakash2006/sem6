@echo off
cd /d "%~dp0"
if not exist node_modules call npm install
if not exist .env.local (
  echo .env.local is missing. Copy .env.example to .env.local and add your Supabase URL and anon key.
  echo See README.md, section 3.
  pause
  exit /b 1
)
start "" http://localhost:5173
npm run dev
