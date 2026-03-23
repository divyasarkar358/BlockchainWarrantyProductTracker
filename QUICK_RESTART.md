# 🚀 Quick Restart Guide

## After Closing VS Code/Terminals:

### Option 1: Use the restart script

Double-click `restart.bat` in your project folder

### Option 2: Manual restart

```bash
# Terminal 1: Start blockchain
npx hardhat node

# Terminal 2: Start frontend
npm run dev
```

## 🔗 Important Addresses

**Contract Address:** `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`

**Frontend URL:** `http://localhost:5173` (or next available port)

## 🔑 Test Accounts (for MetaMask)

**Account #0:**

- Address: `0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266`
- Private Key: `ac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

**Account #1:**

- Address: `0x70997970c51812dc3a010c7d01b50e0d17dc79c8`
- Private Key: `59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d`

## 📋 MetaMask Setup

1. Add network: `Hardhat Local` (Chain ID: 31337, RPC: http://127.0.0.1:8545)
2. Import Account #0 private key for main account
3. Import Account #1 private key for testing transfers

## ✅ Everything is saved permanently:

- ✅ Contract code (in `contracts/WarrantyTracker.sol`)
- ✅ Contract address (in `ignition/deployments/chain-31337/deployed_addresses.json`)
- ✅ Frontend code (in `src/`)
- ✅ Dependencies (in `package.json`)
