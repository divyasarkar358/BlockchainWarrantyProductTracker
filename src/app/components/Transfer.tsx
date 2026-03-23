import { useState } from "react";
import { ArrowRightLeft, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { blockchainService } from "../utils/blockchain";
import { updateProductOwner } from "../utils/localStorage";

export function Transfer() {
  const [formData, setFormData] = useState({
    productId: "",
    newOwnerAddress: "",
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
    if (!formData.newOwnerAddress.trim()) {
      setError("New owner address is required");
      return false;
    }
    if (!formData.newOwnerAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      setError("Invalid Ethereum address format");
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

      // Check if user is the owner
      const warrantyData = await blockchainService.verifyWarranty(formData.productId);
      if (warrantyData.owner.toLowerCase() !== account?.toLowerCase()) {
        throw new Error("You are not the owner of this product. Only the current owner can transfer ownership.");
      }

      // Transfer ownership on blockchain
      const tx = await blockchainService.transferOwnership(
        formData.productId,
        formData.newOwnerAddress
      );

      setTxHash(tx.hash);

      // Wait for transaction confirmation
      await tx.wait();

      // Update localStorage
      updateProductOwner(formData.productId, formData.newOwnerAddress, tx.hash);

      setSuccess(true);
      
      // Reset form
      setFormData({
        productId: "",
        newOwnerAddress: "",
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
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg flex items-center justify-center">
            <ArrowRightLeft className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Transfer Ownership</h1>
            <p className="text-white/70">Transfer product ownership to a new address</p>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-green-400 mb-1">Ownership Transferred Successfully!</h4>
              <p className="text-green-300/80 text-sm">
                The product ownership has been transferred on the blockchain.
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
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              disabled={loading}
            />
            <p className="text-white/50 text-sm mt-1">
              The unique identifier of the product you want to transfer
            </p>
          </div>

          {/* New Owner Address */}
          <div>
            <label htmlFor="newOwnerAddress" className="block text-sm font-medium text-white mb-2">
              New Owner Address (Ethereum Address) *
            </label>
            <input
              type="text"
              id="newOwnerAddress"
              name="newOwnerAddress"
              value={formData.newOwnerAddress}
              onChange={handleChange}
              placeholder="0x..."
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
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
            className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-lg hover:from-pink-600 hover:to-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Transferring...
              </>
            ) : (
              <>
                <ArrowRightLeft className="w-5 h-5" />
                Transfer Ownership
              </>
            )}
          </button>
        </form>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
          <h4 className="font-bold text-orange-400 mb-2">Important Notes:</h4>
          <ul className="text-orange-300/80 text-sm space-y-1 list-disc list-inside">
            <li>Only the current owner can transfer ownership</li>
            <li>You'll need to confirm the transaction in MetaMask</li>
            <li>Gas fees will apply for the blockchain transaction</li>
            <li>The new owner will have full control over the warranty</li>
            <li>This action cannot be undone</li>
          </ul>
        </div>

        {/* Warning Box */}
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <h4 className="font-bold text-red-400 mb-2">⚠️ Warning:</h4>
          <p className="text-red-300/80 text-sm">
            Make sure you have entered the correct Ethereum address. Once ownership is transferred, 
            you will no longer be able to manage this product's warranty.
          </p>
        </div>
      </div>
    </div>
  );
}
