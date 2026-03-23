# WarrantyTracker Smart Contract Deployment Guide

## Prerequisites

1. **MetaMask Wallet**: Install MetaMask browser extension
2. **Test ETH**: Get test ETH from a faucet (for testing on testnets)
3. **Remix IDE**: Use https://remix.ethereum.org for easy deployment

## Deployment Steps

### Option 1: Deploy Using Remix IDE (Recommended for Beginners)

1. **Open Remix IDE**
   - Go to https://remix.ethereum.org

2. **Create Contract File**
   - In the File Explorer, create a new file: `WarrantyTracker.sol`
   - Copy the entire content from `/WarrantyTracker.sol` in this project
   - Paste it into the Remix editor

3. **Compile the Contract**
   - Go to the "Solidity Compiler" tab (left sidebar)
   - Select compiler version `0.8.0` or higher
   - Click "Compile WarrantyTracker.sol"
   - Ensure there are no errors

4. **Deploy the Contract**
   - Go to the "Deploy & Run Transactions" tab
   - Set Environment to "Injected Provider - MetaMask"
   - MetaMask will prompt you to connect - approve it
   - Select your account in MetaMask
   - Click "Deploy"
   - Confirm the transaction in MetaMask
   - Wait for the transaction to be mined

5. **Copy Contract Address**
   - After deployment, you'll see the contract under "Deployed Contracts"
   - Click the copy icon to copy the contract address
   - It will look like: `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb`

6. **Update the Application**
   - Open `/src/app/utils/blockchain.ts`
   - Find this line:
     ```typescript
     export const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000";
     ```
   - Replace it with your deployed contract address:
     ```typescript
     export const CONTRACT_ADDRESS = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb";
     ```

### Option 2: Deploy Using Hardhat

1. **Install Hardhat**
   ```bash
   npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
   npx hardhat init
   ```

2. **Add Contract**
   - Copy `WarrantyTracker.sol` to `contracts/` folder

3. **Create Deployment Script**
   Create `scripts/deploy.js`:
   ```javascript
   async function main() {
     const WarrantyTracker = await ethers.getContractFactory("WarrantyTracker");
     const warrantyTracker = await WarrantyTracker.deploy();
     await warrantyTracker.waitForDeployment();
     console.log("WarrantyTracker deployed to:", await warrantyTracker.getAddress());
   }

   main().catch((error) => {
     console.error(error);
     process.exitCode = 1;
   });
   ```

4. **Deploy**
   ```bash
   npx hardhat run scripts/deploy.js --network <network-name>
   ```

## Recommended Test Networks

### Sepolia Testnet (Recommended)
- **Network Name**: Sepolia
- **RPC URL**: `https://sepolia.infura.io/v3/YOUR-PROJECT-ID`
- **Chain ID**: 11155111
- **Currency Symbol**: SepoliaETH
- **Block Explorer**: https://sepolia.etherscan.io
- **Faucet**: https://sepoliafaucet.com

### Goerli Testnet
- **Network Name**: Goerli
- **RPC URL**: `https://goerli.infura.io/v3/YOUR-PROJECT-ID`
- **Chain ID**: 5
- **Currency Symbol**: GoerliETH
- **Block Explorer**: https://goerli.etherscan.io
- **Faucet**: https://goerlifaucet.com

## Get Test ETH

1. **Sepolia Faucet**
   - Visit: https://sepoliafaucet.com
   - Or: https://www.alchemy.com/faucets/ethereum-sepolia

2. **Request Test ETH**
   - Connect your MetaMask wallet
   - Enter your wallet address
   - Request test ETH (usually 0.5 - 1 ETH per request)

## Verify Contract on Etherscan (Optional)

1. After deployment, go to the block explorer
2. Find your contract address
3. Click "Contract" tab
4. Click "Verify and Publish"
5. Select:
   - Compiler: `v0.8.0+`
   - License: MIT
6. Paste your contract code
7. Verify

## Contract Functions

Once deployed, your contract will have these functions:

### Write Functions (Require Gas)
- `registerProduct(productId, purchaseDate, warrantyPeriod, seller)` - Register a new product
- `transferOwnership(productId, newOwner)` - Transfer product ownership

### Read Functions (Free)
- `verifyWarranty(productId)` - Get warranty details
- `getWarrantyPeriod(productId)` - Get warranty period
- `isProductRegistered(productId)` - Check if product exists

## Troubleshooting

### Issue: Transaction Failed
- **Solution**: Make sure you have enough ETH for gas fees
- Check that Product ID is unique
- Ensure all addresses are valid Ethereum addresses

### Issue: MetaMask Not Connecting
- **Solution**: 
  - Refresh the page
  - Check that MetaMask is unlocked
  - Make sure you're on the correct network

### Issue: Contract Address Not Working
- **Solution**: 
  - Verify the contract address is correct
  - Ensure the contract is deployed on the same network you're connected to
  - Check that the ABI in `blockchain.ts` matches your contract

## Security Notes

⚠️ **Important**:
- Never share your private key or seed phrase
- Always test on testnets before deploying to mainnet
- Deploying to mainnet costs real ETH
- This is a demo contract - audit before production use

## Cost Estimates (Approximate)

- **Deployment**: ~0.005 - 0.01 ETH
- **Register Product**: ~0.001 - 0.002 ETH
- **Transfer Ownership**: ~0.0005 - 0.001 ETH
- **Verify Warranty**: Free (read-only)

## Next Steps

1. Deploy the contract using Remix
2. Copy the contract address
3. Update `CONTRACT_ADDRESS` in `/src/app/utils/blockchain.ts`
4. Test the application with your deployed contract
5. Share the contract address with users who need to interact with it

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your MetaMask is connected to the correct network
3. Ensure you have enough test ETH for transactions
4. Check that the contract address is correctly configured

Happy deploying! 🚀
