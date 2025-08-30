"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, Menu, X, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  address?: string;
  onDisconnect: () => void;
}

export default function Header({ address, onDisconnect }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleFaucet = () => {
    // Mock faucet functionality
    alert("🚰 Faucet: Test tokens sent to your wallet!");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Nira Vault</h1>
              <p className="text-xs text-gray-600">Cross-Chain Lending</p>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link 
            href="/dashboard" 
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            Dashboard
          </Link>
          <Link 
            href="/vaults/usdc-multichain" 
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            Vaults
          </Link>
          <Link 
            href="/cross-chain" 
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            Cross-Chain
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          {address ? (
            <div className="flex items-center space-x-3">
              <Button
                onClick={handleFaucet}
                variant="outline"
                size="sm"
                className="border-green-200 text-green-700 hover:bg-green-50"
              >
                🚰 Faucet
              </Button>
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2">
                <span className="text-sm text-gray-700 font-mono">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </span>
                <button
                  onClick={handleCopyAddress}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <Button
                onClick={onDisconnect}
                variant="outline"
                size="sm"
                className="border-red-200 text-red-700 hover:bg-red-50"
              >
                Disconnect
              </Button>
            </div>
          ) : (
            <div className="text-gray-500">Not connected</div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 py-2 space-y-1">
            <Link 
              href="/dashboard" 
              className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
            >
              Dashboard
            </Link>
            <Link 
              href="/vaults/usdc-multichain" 
              className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
            >
              Vaults
            </Link>
            <Link 
              href="/cross-chain" 
              className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
            >
              Cross-Chain
            </Link>
            {address && (
              <>
                <div className="border-t pt-2 mt-2">
                  <div className="px-3 py-2 text-sm text-gray-500">
                    {address.slice(0, 6)}...{address.slice(-4)}
                  </div>
                  <button
                    onClick={onDisconnect}
                    className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-md"
                  >
                    Disconnect
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
