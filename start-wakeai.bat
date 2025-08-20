@echo off
echo Setting up Node.js PATH...
set PATH=%PATH%;C:\Program Files\nodejs

echo Installing WakeAI dependencies...
npm install

echo Starting WakeAI development server...
npx expo start --web

pause
