@echo off
chcp 65001 >nul
title Fluent Coach
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js est introuvable. Installe-le depuis https://nodejs.org puis relance. & pause & exit /b 1)
where ollama >nul 2>nul || (echo Ollama est introuvable. Installe-le depuis https://ollama.com/download puis relance. & pause & exit /b 1)
tasklist /fi "imagename eq ollama.exe" | find /i "ollama.exe" >nul || start "" /min ollama serve
ollama list | find /i "qwen2.5:3b" >nul || (echo Telechargement du modele IA gratuit qwen2.5:3b, environ 1,9 Go, une seule fois... & ollama pull qwen2.5:3b)
node server.js
pause
