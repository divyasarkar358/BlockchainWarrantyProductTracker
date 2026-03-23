#!/bin/bash
# Quick restart script for Blockchain Warranty Tracker App

echo "🚀 Starting Blockchain Warranty Tracker App..."

# Start Hardhat node in background
echo "📍 Starting Hardhat local blockchain..."
npx hardhat node &
HARDHAT_PID=$!

# Wait a moment for node to start
sleep 3

# Start development server
echo "🌐 Starting development server..."
npm run dev &
DEV_PID=$!

echo ""
echo "✅ Services started!"
echo "📍 Hardhat Node: http://127.0.0.1:8545"
echo "🌐 Frontend: http://localhost:5173 (or next available port)"
echo "📋 Contract Address: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"
echo ""
echo "💡 Test Accounts (Private Keys):"
echo "   Account #0: ac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"
echo "   Account #1: 59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"
echo ""
echo "🛑 To stop: kill $HARDHAT_PID $DEV_PID"