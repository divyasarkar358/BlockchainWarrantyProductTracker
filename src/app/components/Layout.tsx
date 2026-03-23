import { Outlet, Link, useLocation } from "react-router";
import { Shield, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { blockchainService } from "../utils/blockchain";

export function Layout() {
  const location = useLocation();
  const [account, setAccount] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    // Listen for account changes
    blockchainService.onAccountsChanged((accounts) => {
      if (accounts.length === 0) {
        setAccount(null);
      } else {
        setAccount(accounts[0]);
      }
    });

    // Listen for chain changes (reload page)
    blockchainService.onChainChanged(() => {
      window.location.reload();
    });
  }, []);

  const handleConnectWallet = async () => {
    setIsConnecting(true);
    try {
      const address = await blockchainService.connectWallet();
      setAccount(address);
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsConnecting(false);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-white">
              <Shield className="w-8 h-8" />
              <span className="font-bold text-xl">WarrantyChain</span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md transition ${
                  isActive("/")
                    ? "bg-white/20 text-white font-medium"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                Home
              </Link>
              <Link
                to="/register"
                className={`px-3 py-2 rounded-md transition ${
                  isActive("/register")
                    ? "bg-white/20 text-white font-medium"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                Register
              </Link>
              <Link
                to="/verify"
                className={`px-3 py-2 rounded-md transition ${
                  isActive("/verify")
                    ? "bg-white/20 text-white font-medium"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                Verify
              </Link>
              <Link
                to="/transfer"
                className={`px-3 py-2 rounded-md transition ${
                  isActive("/transfer")
                    ? "bg-white/20 text-white font-medium"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                Transfer
              </Link>
            </div>

            {/* Wallet Connect Button */}
            <button
              onClick={handleConnectWallet}
              disabled={isConnecting || !!account}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Wallet className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isConnecting
                  ? "Connecting..."
                  : account
                  ? formatAddress(account)
                  : "Connect Wallet"}
              </span>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex gap-2 pb-3 overflow-x-auto">
            <Link
              to="/"
              className={`px-3 py-1 rounded-md text-sm whitespace-nowrap transition ${
                isActive("/")
                  ? "bg-white/20 text-white font-medium"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              Home
            </Link>
            <Link
              to="/register"
              className={`px-3 py-1 rounded-md text-sm whitespace-nowrap transition ${
                isActive("/register")
                  ? "bg-white/20 text-white font-medium"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              Register
            </Link>
            <Link
              to="/verify"
              className={`px-3 py-1 rounded-md text-sm whitespace-nowrap transition ${
                isActive("/verify")
                  ? "bg-white/20 text-white font-medium"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              Verify
            </Link>
            <Link
              to="/transfer"
              className={`px-3 py-1 rounded-md text-sm whitespace-nowrap transition ${
                isActive("/transfer")
                  ? "bg-white/20 text-white font-medium"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              Transfer
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white/5 backdrop-blur-md border-t border-white/10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-white/60 text-sm">
            <p>© 2026 WarrantyChain. Blockchain-based product warranty tracking.</p>
            <p className="mt-2">
              Powered by Ethereum Smart Contracts
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
