@echo off
cd /d "%~dp0"

set EXPO_NO_TELEMETRY=1
set EXPO_NO_WEB_SETUP=1
set USERPROFILE=%~dp0.expo-home
set HOME=%~dp0.expo-home

if not exist "%USERPROFILE%" mkdir "%USERPROFILE%"

npx expo start --clear --port 8084
