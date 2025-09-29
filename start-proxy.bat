@echo off
echo Installing proxy server dependencies...
npm install express cors node-fetch

echo.
echo Starting Visma Proxy Server...
echo.
echo The proxy will run on http://localhost:3001
echo Your Vue app should be running on https://127.0.0.1:5175
echo.

node proxy-server.js
