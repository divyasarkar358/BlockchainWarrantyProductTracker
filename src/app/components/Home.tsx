import { Link } from "react-router";
import { Shield, FileCheck, ArrowRightLeft, CheckCircle2, Lock, Users } from "lucide-react";

export function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Blockchain-Based
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Product Warranty Tracker
          </span>
        </h1>
        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
          Secure, transparent, and immutable warranty management powered by Ethereum smart contracts.
          Register, verify, and transfer product warranties with blockchain technology.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/register"
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition font-medium"
          >
            Register Product
          </Link>
          <Link
            to="/verify"
            className="px-8 py-3 bg-white/10 backdrop-blur-md text-white rounded-lg hover:bg-white/20 transition border border-white/20 font-medium"
          >
            Verify Warranty
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Register Products</h3>
          <p className="text-white/70">
            Register your products on the blockchain with purchase date, warranty period, and seller information.
            Immutable and tamper-proof records.
          </p>
          <Link to="/register" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 mt-4">
            Register Now →
          </Link>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
            <FileCheck className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Verify Warranty</h3>
          <p className="text-white/70">
            Instantly verify warranty status, ownership, and expiry dates. Access complete product history stored on the blockchain.
          </p>
          <Link to="/verify" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mt-4">
            Verify Now →
          </Link>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg flex items-center justify-center mb-4">
            <ArrowRightLeft className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Transfer Ownership</h3>
          <p className="text-white/70">
            Securely transfer product ownership to new buyers. All transfers are recorded on-chain with complete transparency.
          </p>
          <Link to="/transfer" className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 mt-4">
            Transfer Now →
          </Link>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 mb-16">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Why Use Blockchain for Warranties?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <CheckCircle2 className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">Immutable Records</h4>
              <p className="text-white/70 text-sm">
                Once registered, warranty data cannot be altered or deleted, ensuring complete data integrity.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <Lock className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">Secure & Transparent</h4>
              <p className="text-white/70 text-sm">
                All transactions are cryptographically secured and publicly verifiable on the blockchain.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">Decentralized</h4>
              <p className="text-white/70 text-sm">
                No single entity controls the data. Your warranty information is stored on the Ethereum network.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
              1
            </div>
            <h4 className="font-bold text-white mb-2">Connect Wallet</h4>
            <p className="text-white/70 text-sm">
              Connect your MetaMask wallet to interact with the blockchain
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
              2
            </div>
            <h4 className="font-bold text-white mb-2">Register Product</h4>
            <p className="text-white/70 text-sm">
              Fill in product details and register on the blockchain
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
              3
            </div>
            <h4 className="font-bold text-white mb-2">Verify Anytime</h4>
            <p className="text-white/70 text-sm">
              Check warranty status and ownership details instantly
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
              4
            </div>
            <h4 className="font-bold text-white mb-2">Transfer Securely</h4>
            <p className="text-white/70 text-sm">
              Transfer ownership when selling the product
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
