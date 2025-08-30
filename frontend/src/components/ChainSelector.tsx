"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronDown, 
  Globe, 
  Zap, 
  Shield, 
  TrendingUp,
  Check
} from "lucide-react";

interface Chain {
  id: string;
  name: string;
  chainId: number;
  icon: string;
  color: string;
  apy: number;
  gasFee: string;
  status: 'active' | 'maintenance' | 'coming-soon';
}

/**
 * Chain Selector component for cross-chain deposit/withdraw flows
 * 
 * Allows users to select their preferred blockchain for USDC operations
 * with real-time APY and gas fee information
 */
export default function ChainSelector({ 
  onChainSelect, 
  selectedChain,
  title = "Select Chain",
  description = "Choose your preferred blockchain for this operation"
}: {
  onChainSelect: (chain: Chain) => void;
  selectedChain?: Chain;
  title?: string;
  description?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const chains: Chain[] = [
    {
      id: "ethereum",
      name: "Ethereum",
      chainId: 1,
      icon: "🔵",
      color: "bg-blue-500",
      apy: 14.2,
      gasFee: "$5-15",
      status: 'active'
    },
    {
      id: "arbitrum",
      name: "Arbitrum",
      chainId: 42161,
      icon: "🔷",
      color: "bg-blue-600",
      apy: 14.5,
      gasFee: "$0.5-2",
      status: 'active'
    },
    {
      id: "polygon",
      name: "Polygon",
      chainId: 137,
      icon: "🟣",
      color: "bg-purple-500",
      apy: 13.8,
      gasFee: "$0.1-1",
      status: 'active'
    },
    {
      id: "base",
      name: "Base",
      chainId: 8453,
      icon: "🔹",
      color: "bg-blue-400",
      apy: 14.0,
      gasFee: "$0.5-3",
      status: 'active'
    },
    {
      id: "zetachain",
      name: "ZetaChain",
      chainId: 7000,
      icon: "⚡",
      color: "bg-primary",
      apy: 15.2,
      gasFee: "$0.2-1",
      status: 'active'
    }
  ];

  const handleChainSelect = (chain: Chain) => {
    onChainSelect(chain);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Card className="card-hover">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Selected Chain Display */}
          {selectedChain ? (
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 ${selectedChain.color} rounded-lg flex items-center justify-center text-white font-bold`}>
                  {selectedChain.icon}
                </div>
                <div>
                  <div className="font-semibold">{selectedChain.name}</div>
                  <div className="text-sm text-muted-foreground">
                    APY: {selectedChain.apy}% • Gas: {selectedChain.gasFee}
                  </div>
                </div>
              </div>
              <Badge variant="default" className="bg-secondary text-secondary-foreground">
                <Check className="w-3 h-3 mr-1" />
                Selected
              </Badge>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Globe className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No chain selected</p>
            </div>
          )}

          {/* Chain Selection Button */}
          <Button
            onClick={() => setIsOpen(!isOpen)}
            variant="outline"
            className="w-full justify-between"
          >
            <span>Select Chain</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </Button>

          {/* Chain Options Dropdown */}
          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
              <div className="p-2 space-y-1">
                {chains.map((chain) => (
                  <button
                    key={chain.id}
                    onClick={() => handleChainSelect(chain)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors hover:bg-muted ${
                      selectedChain?.id === chain.id ? 'bg-primary/10 border border-primary/20' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 ${chain.color} rounded-lg flex items-center justify-center text-white font-bold`}>
                        {chain.icon}
                      </div>
                      <div className="text-left">
                        <div className="font-medium">{chain.name}</div>
                        <div className="text-sm text-muted-foreground">
                          APY: {chain.apy}% • Gas: {chain.gasFee}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {chain.status === 'active' && (
                        <Badge variant="secondary" className="text-xs">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      )}
                      {chain.id === 'zetachain' && (
                        <Badge variant="default" className="bg-primary text-xs">
                          <Zap className="w-3 h-3 mr-1" />
                          ZetaChain
                        </Badge>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ZetaChain Benefits */}
          <div className="mt-4 p-4 bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-primary" />
              <span className="font-medium text-sm">ZetaChain Benefits</span>
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <div>• Universal Smart Contracts for seamless cross-chain operations</div>
              <div>• Lower gas fees and faster transactions</div>
              <div>• Higher APY due to cross-chain arbitrage opportunities</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
