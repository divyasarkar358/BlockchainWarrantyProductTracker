# 🔗 Blockchain-Based Product Warranty Tracker

A decentralized web application for managing product warranties using Ethereum smart contracts. Built with React, TypeScript, Ethers.js, and Solidity.

## ✨ Features

- **🔐 Blockchain Registration**: Register products on the Ethereum blockchain with immutable records
- **✅ Warranty Verification**: Instantly verify warranty status, ownership, and expiry dates
- **🔄 Ownership Transfer**: Securely transfer product ownership between addresses
- **💼 MetaMask Integration**: Seamless Web3 wallet connection
- **💾 Local Storage**: Cache product details for quick access
- **📱 Responsive Design**: Modern UI with glassmorphism effects
- **⛓️ Smart Contract Events**: Track all transactions with blockchain events

## 🏗️ Architecture

### Frontend
- **React 18** with TypeScript
- **React Router** for navigation
- **Ethers.js v6** for blockchain interaction
- **Tailwind CSS v4** for styling
- **Lucide React** for icons

### Smart Contract
- **Solidity ^0.8.0**
- **WarrantyTracker.sol** with warranty management logic
- Events for ProductRegistered and OwnershipTransferred
- View functions for warranty verification

## 📁 Project Structure

```
/
├── WarrantyTracker.sol              # Solidity smart contract
├── CONTRACT_DEPLOYMENT_GUIDE.md     # Contract deployment instructions
├── src/
│   ├── app/
│   │   ├── App.tsx                  # Main application component
│   │   ├── routes.tsx               # React Router configuration
│   │   ├── components/
│   │   │   ├── Layout.tsx           # Navigation and layout
│   │   │   ├── Home.tsx             # Home page
│   │   │   ├── Register.tsx         # Product registration
│   │   │   ├── Verify.tsx           # Warranty verification
│   │   │   └── Transfer.tsx         # Ownership transfer
│   │   └── utils/
│   │       ├── blockchain.ts        # Blockchain service & utilities
│   │       └── localStorage.ts      # Local storage helpers
```

## 🚀 Getting Started

### Prerequisites

1. **MetaMask Browser Extension**
   - Install from [metamask.io](https://metamask.io)
   - Create an account and save your seed phrase securely

2. **Test ETH**
   - Get test ETH from a faucet (Sepolia recommended)
   - Visit: https://sepoliafaucet.com

### Installation

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Deploy Smart Contract**
   - Follow the guide in `CONTRACT_DEPLOYMENT_GUIDE.md`
   - Use Remix IDE: https://remix.ethereum.org
   - Deploy to Sepolia testnet
   - Copy the deployed contract address

3. **Configure Contract Address**
   - Open `/src/app/utils/blockchain.ts`
   - Update the `CONTRACT_ADDRESS` constant:
     ```typescript
     export const CONTRACT_ADDRESS = "0xYourContractAddressHere";
     ```

4. **Run the Application**
   ```bash
   npm run dev
   ```

5. **Connect MetaMask**
   - Click "Connect Wallet" in the app
   - Approve the connection in MetaMask
   - Make sure you're on the same network as your deployed contract

## 📖 How to Use

### 1. Register a Product

1. Navigate to **Register** page
2. Fill in the form:
   - **Product ID**: Unique identifier (e.g., `PROD-12345`)
   - **Product Name**: Name of the product (e.g., `iPhone 15 Pro`)
   - **Purchase Date**: When the product was purchased
   - **Warranty Period**: Duration in days (e.g., `365` for 1 year)
   - **Seller Address**: Ethereum address of the seller
3. Click **Register Product**
4. Confirm the transaction in MetaMask
5. Wait for blockchain confirmation
6. Product is now registered!

### 2. Verify Warranty

1. Navigate to **Verify** page
2. Enter the **Product ID**
3. Click **Verify**
4. View warranty details:
   - Current owner
   - Warranty status (Active/Expired)
   - Purchase date
   - Expiry date
   - Seller information
   - Days remaining

### 3. Transfer Ownership

1. Navigate to **Transfer** page
2. Enter:
   - **Product ID**: ID of the product you own
   - **New Owner Address**: Ethereum address of the new owner
3. Click **Transfer Ownership**
4. Confirm the transaction in MetaMask
5. Ownership transferred!

## 🔧 Smart Contract Functions

### Write Functions (Require Gas)

```solidity
// Register a new product
function registerProduct(
    string memory _productId,
    uint256 _purchaseDate,
    uint256 _warrantyPeriod,
    address _seller
) public

// Transfer product ownership
function transferOwnership(
    string memory _productId,
    address _newOwner
) public
```

### Read Functions (Free)

```solidity
// Verify warranty and get details
function verifyWarranty(string memory _productId) 
    public view returns (
        address owner,
        uint256 expiryTimestamp,
        bool isValid,
        uint256 purchaseDate,
        address seller
    )

// Check if product is registered
function isProductRegistered(string memory _productId) 
    public view returns (bool)

// Get warranty period
function getWarrantyPeriod(string memory _productId) 
    public view returns (uint256)
```

### Events

```solidity
event ProductRegistered(
    string indexed productId,
    address indexed owner,
    uint256 purchaseDate,
    uint256 warrantyPeriod,
    address seller
);

event OwnershipTransferred(
    string indexed productId,
    address indexed previousOwner,
    address indexed newOwner
);
```

## 💡 Technical Details

### Blockchain Service

The `BlockchainService` class in `blockchain.ts` provides:

- **Wallet Connection**: MetaMask integration with account management
- **Smart Contract Interaction**: Type-safe contract calls using Ethers.js
- **Error Handling**: User-friendly error messages
- **Transaction Management**: Async/await pattern for blockchain operations
- **Event Listeners**: Account and chain change detection

### Local Storage

Product details are cached in localStorage for:
- Quick access to product information
- Displaying product names (not stored on-chain)
- Transaction history tracking

### Warranty Calculation

Warranties are calculated using:
- **Purchase Date**: Unix timestamp
- **Warranty Period**: Days
- **Expiry**: `purchaseDate + (warrantyPeriod * 1 day)`
- **Validation**: Current time compared to expiry

## 🌐 Supported Networks

- ✅ Sepolia Testnet (Recommended)
- ✅ Goerli Testnet
- ✅ Ethereum Mainnet (Production)
- ✅ Any EVM-compatible network

## ⚠️ Security Considerations

**This is a demo application. Before production use:**

1. ✅ **Smart Contract Audit**: Get professional security audit
2. ✅ **Access Control**: Implement role-based permissions
3. ✅ **Rate Limiting**: Add transaction limits
4. ✅ **Input Validation**: Enhance validation on all inputs
5. ✅ **Testing**: Comprehensive unit and integration tests
6. ✅ **Upgradability**: Consider proxy patterns for upgrades

**Never:**
- ❌ Share your private key or seed phrase
- ❌ Store sensitive data on-chain without encryption
- ❌ Deploy to mainnet without thorough testing
- ❌ Use this for collecting PII without proper consent

## 📝 Common Issues & Solutions

### Issue: MetaMask Not Connecting
**Solution**: 
- Refresh the page
- Ensure MetaMask is unlocked
- Check you're on the correct network

### Issue: Transaction Failing
**Solution**:
- Ensure you have enough ETH for gas
- Verify product ID is unique (for registration)
- Check you're the owner (for transfers)

### Issue: Contract Not Found
**Solution**:
- Verify `CONTRACT_ADDRESS` is correctly set
- Ensure contract is deployed on current network
- Check the ABI matches your deployed contract

## 🎨 UI Components

- **Home Page**: Overview and feature highlights
- **Register Page**: Product registration form with validation
- **Verify Page**: Warranty verification with detailed results
- **Transfer Page**: Ownership transfer with safety warnings
- **Layout**: Responsive navigation with wallet connection

## 📊 Gas Estimates (Approximate on Sepolia)

| Operation | Gas Cost |
|-----------|----------|
| Deploy Contract | ~0.005-0.01 ETH |
| Register Product | ~0.001-0.002 ETH |
| Transfer Ownership | ~0.0005-0.001 ETH |
| Verify Warranty | Free (read-only) |

## 🔮 Future Enhancements

- [ ] Multi-signature support for transfers
- [ ] Warranty extension functionality
- [ ] Product categories and filtering
- [ ] QR code generation for products
- [ ] Email notifications for warranty expiry
- [ ] Mobile app version
- [ ] IPFS integration for product images
- [ ] ENS support for human-readable addresses

## 📄 License

This project uses the MIT License for the smart contract (as specified in the SPDX identifier).

## 🤝 Contributing

This is a demo project created for educational purposes. Feel free to fork and modify for your own use cases.

## ⚡ Quick Start Checklist

- [ ] Install MetaMask
- [ ] Get test ETH from faucet
- [ ] Deploy WarrantyTracker.sol using Remix
- [ ] Copy contract address
- [ ] Update CONTRACT_ADDRESS in blockchain.ts
- [ ] Run the application
- [ ] Connect wallet
- [ ] Register your first product
- [ ] Verify warranty
- [ ] Transfer ownership

## 📞 Support

For issues or questions:
1. Check the browser console for errors
2. Verify MetaMask connection
3. Ensure sufficient test ETH
4. Review the deployment guide

---

**Built with ❤️ using Ethereum, React, and TypeScript**

**Powered by Web3 Technology** 🚀
