import { ethers } from 'ethers';

// Contract ABI - Generated from WarrantyTracker.sol
export const CONTRACT_ABI = [
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "string", "name": "productId", "type": "string" },
      { "indexed": true, "internalType": "address", "name": "previousOwner", "type": "address" },
      { "indexed": true, "internalType": "address", "name": "newOwner", "type": "address" }
    ],
    "name": "OwnershipTransferred",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "string", "name": "productId", "type": "string" },
      { "indexed": true, "internalType": "address", "name": "owner", "type": "address" },
      { "indexed": false, "internalType": "uint256", "name": "purchaseDate", "type": "uint256" },
      { "indexed": false, "internalType": "uint256", "name": "warrantyPeriod", "type": "uint256" },
      { "indexed": false, "internalType": "address", "name": "seller", "type": "address" }
    ],
    "name": "ProductRegistered",
    "type": "event"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_productId", "type": "string" }
    ],
    "name": "getWarrantyPeriod",
    "outputs": [
      { "internalType": "uint256", "name": "", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_productId", "type": "string" }
    ],
    "name": "isProductRegistered",
    "outputs": [
      { "internalType": "bool", "name": "", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_productId", "type": "string" },
      { "internalType": "uint256", "name": "_purchaseDate", "type": "uint256" },
      { "internalType": "uint256", "name": "_warrantyPeriod", "type": "uint256" },
      { "internalType": "address", "name": "_seller", "type": "address" }
    ],
    "name": "registerProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_productId", "type": "string" },
      { "internalType": "address", "name": "_newOwner", "type": "address" }
    ],
    "name": "transferOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_productId", "type": "string" }
    ],
    "name": "verifyWarranty",
    "outputs": [
      { "internalType": "address", "name": "owner", "type": "address" },
      { "internalType": "uint256", "name": "expiryTimestamp", "type": "uint256" },
      { "internalType": "bool", "name": "isValid", "type": "bool" },
      { "internalType": "uint256", "name": "purchaseDate", "type": "uint256" },
      { "internalType": "address", "name": "seller", "type": "address" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

// REPLACE THIS WITH YOUR DEPLOYED CONTRACT ADDRESS
// Example: export const CONTRACT_ADDRESS = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb";
export const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export interface BlockchainState {
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  contract: ethers.Contract | null;
  account: string | null;
  isConnected: boolean;
}

export interface WarrantyData {
  owner: string;
  expiryTimestamp: bigint;
  isValid: boolean;
  purchaseDate: bigint;
  seller: string;
}

export class BlockchainService {
  private state: BlockchainState = {
    provider: null,
    signer: null,
    contract: null,
    account: null,
    isConnected: false,
  };

  /**
   * Check if MetaMask is installed
   */
  isMetaMaskInstalled(): boolean {
    return typeof window !== 'undefined' && typeof (window as any).ethereum !== 'undefined';
  }

  /**
   * Initialize blockchain connection
   */
  async initBlockchain(): Promise<BlockchainState> {
    if (!this.isMetaMaskInstalled()) {
      throw new Error('MetaMask is not installed. Please install MetaMask to use this application.');
    }

    try {
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();
      const account = await signer.getAddress();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      this.state = {
        provider,
        signer,
        contract,
        account,
        isConnected: true,
      };

      return this.state;
    } catch (error: any) {
      throw new Error(`Failed to initialize blockchain: ${error.message}`);
    }
  }

  /**
   * Connect wallet
   */
  async connectWallet(): Promise<string> {
    if (!this.isMetaMaskInstalled()) {
      throw new Error('MetaMask is not installed. Please install MetaMask to use this application.');
    }

    try {
      const accounts = await (window as any).ethereum.request({
        method: 'eth_requestAccounts',
      });

      await this.initBlockchain();
      return accounts[0];
    } catch (error: any) {
      if (error.code === 4001) {
        throw new Error('User rejected the connection request.');
      }
      throw new Error(`Failed to connect wallet: ${error.message}`);
    }
  }

  /**
   * Get current account
   */
  getAccount(): string | null {
    return this.state.account;
  }

  /**
   * Register a new product
   */
  async registerProduct(
    productId: string,
    purchaseDate: Date,
    warrantyPeriod: number,
    sellerAddress: string
  ): Promise<ethers.ContractTransactionResponse> {
    if (!this.state.contract) {
      throw new Error('Blockchain not initialized. Please connect your wallet first.');
    }

    if (CONTRACT_ADDRESS === " 0x5FbDB2315678afecb367f032d93F642f64180aa3") {
      throw new Error('Contract address not set. Please deploy the contract and update CONTRACT_ADDRESS in blockchain.ts');
    }

    try {
      const purchaseTimestamp = Math.floor(purchaseDate.getTime() / 1000);
      
      const tx = await this.state.contract.registerProduct(
        productId,
        purchaseTimestamp,
        warrantyPeriod,
        sellerAddress
      );

      return tx;
    } catch (error: any) {
      throw new Error(`Failed to register product: ${error.reason || error.message}`);
    }
  }

  /**
   * Verify warranty
   */
  async verifyWarranty(productId: string): Promise<WarrantyData> {
    if (!this.state.contract) {
      throw new Error('Blockchain not initialized. Please connect your wallet first.');
    }

    if (CONTRACT_ADDRESS === " 0x5FbDB2315678afecb367f032d93F642f64180aa3") {
      throw new Error('Contract address not set. Please deploy the contract and update CONTRACT_ADDRESS in blockchain.ts');
    }

    try {
      const result = await this.state.contract.verifyWarranty(productId);
      
      return {
        owner: result[0],
        expiryTimestamp: result[1],
        isValid: result[2],
        purchaseDate: result[3],
        seller: result[4],
      };
    } catch (error: any) {
      throw new Error(`Failed to verify warranty: ${error.reason || error.message}`);
    }
  }

  /**
   * Transfer ownership
   */
  async transferOwnership(
    productId: string,
    newOwnerAddress: string
  ): Promise<ethers.ContractTransactionResponse> {
    if (!this.state.contract) {
      throw new Error('Blockchain not initialized. Please connect your wallet first.');
    }

    if (CONTRACT_ADDRESS === " 0x5FbDB2315678afecb367f032d93F642f64180aa3") {
      throw new Error('Contract address not set. Please deploy the contract and update CONTRACT_ADDRESS in blockchain.ts');
    }

    try {
      const tx = await this.state.contract.transferOwnership(productId, newOwnerAddress);
      return tx;
    } catch (error: any) {
      throw new Error(`Failed to transfer ownership: ${error.reason || error.message}`);
    }
  }

  /**
   * Check if product is registered
   */
  async isProductRegistered(productId: string): Promise<boolean> {
    if (!this.state.contract) {
      throw new Error('Blockchain not initialized. Please connect your wallet first.');
    }

    if (CONTRACT_ADDRESS === " 0x5FbDB2315678afecb367f032d93F642f64180aa3") {
      throw new Error('Contract address not set. Please deploy the contract and update CONTRACT_ADDRESS in blockchain.ts');
    }

    try {
      return await this.state.contract.isProductRegistered(productId);
    } catch (error: any) {
      throw new Error(`Failed to check registration: ${error.reason || error.message}`);
    }
  }

  /**
   * Listen to account changes
   */
  onAccountsChanged(callback: (accounts: string[]) => void): void {
    if (this.isMetaMaskInstalled()) {
      (window as any).ethereum.on('accountsChanged', callback);
    }
  }

  /**
   * Listen to chain changes
   */
  onChainChanged(callback: (chainId: string) => void): void {
    if (this.isMetaMaskInstalled()) {
      (window as any).ethereum.on('chainChanged', callback);
    }
  }
}

// Singleton instance
export const blockchainService = new BlockchainService();
