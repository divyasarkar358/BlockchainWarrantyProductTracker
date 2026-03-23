import { useState } from "react";
import { FileCheck, Loader2, AlertCircle, CheckCircle, XCircle, Calendar, User, Store } from "lucide-react";
import { blockchainService, WarrantyData } from "../utils/blockchain";
import { getProductById } from "../utils/localStorage";

export function Verify() {
  const [productId, setProductId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [warrantyData, setWarrantyData] = useState<WarrantyData | null>(null);
  const [localData, setLocalData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!productId.trim()) {
      setError("Product ID is required");
      return;
    }

    setLoading(true);
    setError("");
    setWarrantyData(null);
    setLocalData(null);

    try {
      // Check if wallet is connected
      const account = blockchainService.getAccount();
      if (!account) {
        await blockchainService.connectWallet();
      }

      // Verify warranty on blockchain
      const data = await blockchainService.verifyWarranty(productId);
      setWarrantyData(data);

      // Get local storage data
      const local = getProductById(productId);
      setLocalData(local);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getDaysRemaining = (expiryTimestamp: bigint) => {
    const now = Math.floor(Date.now() / 1000);
    const expiry = Number(expiryTimestamp);
    const diff = expiry - now;
    const days = Math.floor(diff / (24 * 60 * 60));
    return days;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
            <FileCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Verify Warranty</h1>
            <p className="text-white/70">Check warranty status and product details</p>
          </div>
        </div>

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
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={productId}
              onChange={(e) => {
                setProductId(e.target.value);
                setError("");
              }}
              placeholder="Enter Product ID"
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <FileCheck className="w-5 h-5" />
                  Verify
                </>
              )}
            </button>
          </div>
        </form>

        {/* Results */}
        {warrantyData && (
          <div className="space-y-6">
            {/* Status Card */}
            <div className={`p-6 rounded-xl border-2 ${
              warrantyData.isValid 
                ? 'bg-green-500/10 border-green-500/50' 
                : 'bg-red-500/10 border-red-500/50'
            }`}>
              <div className="flex items-center gap-3 mb-2">
                {warrantyData.isValid ? (
                  <CheckCircle className="w-8 h-8 text-green-400" />
                ) : (
                  <XCircle className="w-8 h-8 text-red-400" />
                )}
                <div>
                  <h3 className={`text-2xl font-bold ${
                    warrantyData.isValid ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {warrantyData.isValid ? 'Warranty Active' : 'Warranty Expired'}
                  </h3>
                  {warrantyData.isValid && (
                    <p className="text-green-300/80">
                      {getDaysRemaining(warrantyData.expiryTimestamp)} days remaining
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* Product ID */}
              {localData && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <FileCheck className="w-5 h-5 text-purple-400" />
                    <h4 className="font-bold text-white">Product Name</h4>
                  </div>
                  <p className="text-white/80">{localData.productName}</p>
                </div>
              )}

              {/* Product ID */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <FileCheck className="w-5 h-5 text-blue-400" />
                  <h4 className="font-bold text-white">Product ID</h4>
                </div>
                <p className="text-white/80 break-all">{productId}</p>
              </div>

              {/* Current Owner */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-5 h-5 text-cyan-400" />
                  <h4 className="font-bold text-white">Current Owner</h4>
                </div>
                <p className="text-white/80 font-mono text-sm break-all">{warrantyData.owner}</p>
                <p className="text-white/50 text-xs mt-1">{formatAddress(warrantyData.owner)}</p>
              </div>

              {/* Seller */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Store className="w-5 h-5 text-pink-400" />
                  <h4 className="font-bold text-white">Seller</h4>
                </div>
                <p className="text-white/80 font-mono text-sm break-all">{warrantyData.seller}</p>
                <p className="text-white/50 text-xs mt-1">{formatAddress(warrantyData.seller)}</p>
              </div>

              {/* Purchase Date */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-green-400" />
                  <h4 className="font-bold text-white">Purchase Date</h4>
                </div>
                <p className="text-white/80">{formatDate(warrantyData.purchaseDate)}</p>
              </div>

              {/* Expiry Date */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-orange-400" />
                  <h4 className="font-bold text-white">Warranty Expires</h4>
                </div>
                <p className="text-white/80">{formatDate(warrantyData.expiryTimestamp)}</p>
              </div>
            </div>

            {/* Transaction Hash */}
            {localData?.txHash && (
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <h4 className="font-bold text-white mb-2">Registration Transaction</h4>
                <p className="text-white/80 font-mono text-sm break-all">{localData.txHash}</p>
              </div>
            )}
          </div>
        )}

        {/* Info Box */}
        {!warrantyData && !loading && (
          <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <h4 className="font-bold text-blue-400 mb-2">How to Verify:</h4>
            <ul className="text-blue-300/80 text-sm space-y-1 list-disc list-inside">
              <li>Enter the unique Product ID in the field above</li>
              <li>Click "Verify" to check warranty status on the blockchain</li>
              <li>View complete warranty details including owner and expiry date</li>
              <li>All data is retrieved directly from the Ethereum blockchain</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
