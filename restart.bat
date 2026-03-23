@echo off
echo 🚀 Starting Blockchain Warranty Tracker App...
echo.

echo 📍 Starting Hardhat local blockchain...
start "Hardhat Node" cmd /c "npx hardhat node"

timeout /t 3 /nobreak > nul

echo 🌐 Starting development server...
start "Dev Server" cmd /c "npm run dev"

echo.
echo ✅ Services started!
echo 📍 Hardhat Node: http://127.0.0.1:8545
echo 🌐 Frontend: http://localhost:5173 (or next available port)
echo 📋 Contract Address: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
echo.
echo 💡 Test Accounts (Private Keys for MetaMask import):
echo    Account #0: ac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
echo    Account #1: 59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
echo.
echo 🛑 Close the terminal windows to stop services
echo.
pause