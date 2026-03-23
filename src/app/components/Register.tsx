import { useState } from "react";
import { Shield, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { blockchainService } from "../utils/blockchain";
import { saveProductToStorage } from "../utils/localStorage";

export function Register() {
  const [formData, setFormData] = useState({
    productId: "",
    productName: "",
    purchaseDate: "",
    warrantyPeriod: "",
    sellerAddress: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [txHash, setTxHash] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
    setSuccess(false);
  };

  const validateForm = (): boolean => {
    if (!formData.productId.trim()) {
      setError("Product ID is required");
      return false;
    }
    if (!formData.productName.trim()) {
      setError("Product name is required");
      return false;
    }
    if (!formData.purchaseDate) {
      setError("Purchase date is required");
      return false;
    }
    if (!formData.warrantyPeriod || parseInt(formData.warrantyPeriod) <= 0) {
      setError("Valid warranty period is required");
      return false;
    }
    if (!formData.sellerAddress.trim()) {
      setError("Seller address is required");
      return false;
    }
    if (!formData.sellerAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      setError("Invalid seller address format");
      return false;
    }

    const purchaseDate = new Date(formData.purchaseDate);
    if (purchaseDate > new Date()) {
      setError("Purchase date cannot be in the future");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);
    setTxHash("");

    try {
      // Check if wallet is connected
      const account = blockchainService.getAccount();
      if (!account) {
        await blockchainService.connectWallet();
      }

      // Register product on blockchain
      const purchaseDate = new Date(formData.purchaseDate);
      const warrantyPeriod = parseInt(formData.warrantyPeriod);

      const tx = await blockchainService.registerProduct(
        formData.productId,
        purchaseDate,
        warrantyPeriod,
        formData.sellerAddress
      );

      setTxHash(tx.hash);

      // Wait for transaction confirmation
      await tx.wait();

      // Save to localStorage
      saveProductToStorage({
        productId: formData.productId,
        productName: formData.productName,
        purchaseDate: formData.purchaseDate,
        warrantyPeriod: warrantyPeriod,
        seller: formData.sellerAddress,
        owner: account || "",
        txHash: tx.hash,
        registeredAt: new Date().toISOString(),
      });

      setSuccess(true);
      
      // Reset form
      setFormData({
        productId: "",
        productName: "",
        purchaseDate: "",
        warrantyPeriod: "",
        sellerAddress: "",
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Register Product</h1>
            <p className="text-white/70">Register your product warranty on the blockchain</p>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-green-400 mb-1">Product Registered Successfully!</h4>
              <p className="text-green-300/80 text-sm">
                Your product has been registered on the blockchain.
              </p>
              {txHash && (
                <p className="text-green-300/80 text-sm mt-2 break-all">
                  Transaction Hash: <code className="bg-black/20 px-2 py-1 rounded">{txHash}</code>
                </p>
              )}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-red-400 mb-1">Error</h4>
              <p className="text-red-300/80 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product ID */}
          <div>
            <label htmlFor="productId" className="block text-sm font-medium text-white mb-2">
              Product ID *
            </label>
            <input
              type="text"
              id="productId"
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              placeholder="e.g., PROD-12345"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={loading}
            />
          </div>

          {/* Product Name */}
          <div>
            <label htmlFor="productName" className="block text-sm font-medium text-white mb-2">
              Product Name *
            </label>
            <input
              type="text"
              id="productName"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              placeholder="e.g., iPhone 15 Pro"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={loading}
            />
          </div>

          {/* Purchase Date */}
          <div>
            <label htmlFor="purchaseDate" className="block text-sm font-medium text-white mb-2">
              Purchase Date *
            </label>
            <input
              type="date"
              id="purchaseDate"
              name="purchaseDate"
              value={formData.purchaseDate}
              onChange={handleChange}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={loading}
            />
          </div>

          {/* Warranty Period */}
          <div>
            <label htmlFor="warrantyPeriod" className="block text-sm font-medium text-white mb-2">
              Warranty Period (Days) *
            </label>
            <input
              type="number"
              id="warrantyPeriod"
              name="warrantyPeriod"
              value={formData.warrantyPeriod}
              onChange={handleChange}
              placeholder="e.g., 365"
              min="1"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={loading}
            />
            <p className="text-white/50 text-sm mt-1">
              Common: 365 days (1 year), 730 days (2 years), 1095 days (3 years)
            </p>
          </div>

          {/* Seller Address */}
          <div>
            <label htmlFor="sellerAddress" className="block text-sm font-medium text-white mb-2">
              Seller Address (Ethereum Address) *
            </label>
            <input
              type="text"
              id="sellerAddress"
              name="sellerAddress"
              value={formData.sellerAddress}
              onChange={handleChange}
              placeholder="0x..."
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={loading}
            />
            <p className="text-white/50 text-sm mt-1">
              Must be a valid Ethereum address (42 characters starting with 0x)
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Registering...
              </>
            ) : (
              <>
                <Shield className="w-5 h-5" />
                Register Product
              </>
            )}
          </button>
        </form>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <h4 className="font-bold text-blue-400 mb-2">Important Notes:</h4>
          <ul className="text-blue-300/80 text-sm space-y-1 list-disc list-inside">
            <li>Make sure your MetaMask wallet is connected</li>
            <li>You'll need to confirm the transaction in MetaMask</li>
            <li>Gas fees will apply for the blockchain transaction</li>
            <li>Product ID must be unique and not already registered</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
