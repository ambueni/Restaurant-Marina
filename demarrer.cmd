@echo off
title Marina Restaurant - port 3000
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serveur.ps1"
if errorlevel 1 pause
